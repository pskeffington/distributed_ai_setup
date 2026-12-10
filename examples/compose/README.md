# Disposable Docker Compose service setup

Status: GUIDE-04 / procedure and static manifest review only. G03 remains NOT RUN. This smoke lab has exactly two services: PostgreSQL and NATS JetStream, with separate internal networks, no published ports, no broker authentication and synthetic data only. It demonstrates startup and sequential database invariants, not integrated distributed AI. Never attach other containers to the unauthenticated broker or expose it remotely.

## 1. Understand the pieces

Docker Engine runs containers. Compose reads compose.yaml and manages the two services, their networks and named volumes. An image is the immutable software artifact, a container is a running instance, and a volume holds persistent data beyond container lifetime. Docker Desktop is an optional interface and managed Linux VM on macOS, not a different service architecture.

```mermaid
flowchart LR
  O["Authorized operator / Docker CLI"] --> E["Disposable Docker engine"]
  subgraph DB["Internal database network"]
    P["PostgreSQL"]
    V[("pgdata")]
    P --- V
  end
  subgraph MQ["Internal broker network"]
    N["NATS JetStream"]
    J[("jetstream")]
    N --- J
  end
  E --> P
  E --> N
```

No network link between the services, no host port mappings, no worker or MCP listener. Engine administration can still control both containers. Internal networks do not establish isolation from a privileged host or daemon operator.

## 2. Prepare an approved disposable engine

Complete G00, G01 and G02 according to the [readiness register](../../planning/build-readiness.json). G02 includes the existing K3s dependency gate as well as R1 dependencies; do not infer R1 authorization from two resolved OCI digests alone. Prepare acquisition in parallel where authorized; do not start workloads until prerequisites are accepted.

| Host | Existing supported route |
|---|---|
| Linux amd64 or arm64 | [Docker Engine install selector](https://docs.docker.com/engine/install/), with the appropriate distribution instructions and Compose v2 plugin |
| macOS Apple silicon or Intel | [Docker Desktop for Mac](https://docs.docker.com/desktop/setup/install/mac-install/), choose the reviewed compatible installer and native Linux image architecture |
| Other OS, unsupported release or incompatible architecture | BLOCKED for this procedure until an approved compatible environment is provided |

For example, on a fresh supported Ubuntu VM, follow the [official Ubuntu repository setup](https://docs.docker.com/engine/install/ubuntu/) to install the signed vendor repository. Do not remove packages from an existing machine to follow the example. List exact candidates after the repository is configured:

```sh
apt list --all-versions docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Select and record approved versions and package hashes, including transitive dependencies, before installation. The vendor's latest-version install and convenience scripts are not immutable dependency locks. Use the distribution-specific procedure for other Linux hosts. On macOS, verify the chosen release's supported OS, architecture, installer checksum and signature, then open the approved DMG, move Docker to Applications and launch it. Review requested privileges and licensing before proceeding. Do not enable Desktop Kubernetes for this R1 exercise.

Docker access can be root-equivalent. Use a dedicated authorized operator/VM, not a world-writable socket, a public daemon TCP listener or arbitrary docker-group membership. See [Linux post-install security guidance](https://docs.docker.com/engine/install/linux-postinstall/). No privileged worker, host socket mount or broad host directory mount is needed.

## 3. Select the exact context and inspect the environment

From the repository root:

```sh
cd examples/compose
docker context ls
docker context show
docker version
docker compose version
```

Inspect the intended context endpoint privately, then set LAB_CONTEXT to its exact reviewed name. All subsequent commands explicitly target that context through the helper functions below. Use a fresh POSIX-compatible shell. Run steps in order, stopping on unexpected results. The explicit Compose file prevents accidental discovery of an override file. Do not use shell aliases that inject extra flags.

```sh
: "${LAB_CONTEXT:?set approved disposable context name}"
docker context inspect "$LAB_CONTEXT"
labdocker() { docker --context "$LAB_CONTEXT" "$@"; }
labcompose() {
  labdocker compose -f compose.yaml -p dai-messaging-lab "$@"
}
labdocker version
labdocker info --format '{{.OSType}}/{{.Architecture}}'
labdocker compose version
labdocker ps -a
labdocker network ls
labdocker volume ls
```

Review host resources, VM network ranges, existing containers and volumes. Use only a dedicated disposable engine. No existing project named dai-messaging-lab, existing project volume or network may be reused for the initial schema setup. If any exists, stop and follow the recovery section, not a reset. Set LAB_PLATFORM to the reviewed native Linux platform (linux/amd64 or linux/arm64). The daemon may report x86_64 or aarch64; normalize these to amd64 and arm64 when comparing. Confirm the actual server and client versions against approved records. Do not set emulation as a workaround for missing images.

## 4. Acquire immutable images

The existing [lock](versions.lock.json) lists the PostgreSQL and NATS candidate versions. Their digests and engine/plugin versions remain unresolved in the checked-in lock. Do not infer a digest from a tag or prefix. Follow the [dependency acquisition procedure](../../planning/dependency-acquisition.md). On the approved connected staging path, inspect candidate metadata:

```sh
labdocker buildx imagetools inspect docker.io/library/postgres:18.7
labdocker buildx imagetools inspect docker.io/library/nats:2.15.3-alpine
```

Record index digest, selected platform manifest digest, image config digest, available provenance and reviewer disposition. Reinspect the immutable reference using [Buildx imagetools](https://docs.docker.com/reference/cli/docker/buildx/imagetools/inspect/) and the canonical acquisition method. The selected digest must be a runnable platform manifest, not an attestation or image configuration ID. Registry metadata retrieval is not installation or advisory clearance.

Only after approval, set POSTGRES_IMAGE and NATS_IMAGE to their full reviewed repository@sha256 references and export them. Check each against the approved platform record before pulling. Values are intentionally not supplied by this guide.

```sh
export POSTGRES_IMAGE NATS_IMAGE LAB_PLATFORM
(
  set -eu
  case "${LAB_PLATFORM:?approved platform required}" in
    linux/amd64|linux/arm64) ;;
    *) exit 1 ;;
  esac
  printf '%s\n' "${POSTGRES_IMAGE:?approved digest required}" |
    grep -Eq '^docker\.io/library/postgres@sha256:[0-9a-f]{64}$'
  printf '%s\n' "${NATS_IMAGE:?approved digest required}" |
    grep -Eq '^docker\.io/library/nats@sha256:[0-9a-f]{64}$'
  for image in "$POSTGRES_IMAGE" "$NATS_IMAGE"; do
    labdocker image pull --platform "$LAB_PLATFORM" "$image"
    test "$(labdocker image inspect --format '{{.Os}}/{{.Architecture}}' "$image")" = "$LAB_PLATFORM"
    labdocker image inspect --format '{{.Id}} {{json .RepoDigests}}' "$image"
  done
)
```

Compare the actual local image IDs to the approved config identities and the recorded repository digests to the approved manifest identities. An image ID is not a manifest digest. If the command fails or identity differs, stop. Close the acquisition path according to G01 policy before startup. No implicit pulls during Compose execution.

## 5. Prepare the disposable secret

Create the initial secret once, on the approved engine's accessible project filesystem. The local path is a Compose file-backed secret, not a general secrets vault. Confirm the directory is private and ignored by Git. Do not use an existing secret or turn shell tracing on.

```sh
(
  set -eu
  umask 077
  mkdir -p .secrets
  chmod 700 .secrets
  test ! -e .secrets/db-password
  git check-ignore -q .secrets/db-password
  openssl rand -hex 32 > .secrets/db-password
)
```

Check owner/mode without reading the contents. The source must be readable by the intended entrypoint and inaccessible to unrelated users. If a mount/permission error occurs, investigate the approved engine and image requirements without world-readable permissions. The fixture_admin user is privileged inside this disposable database only. Never reuse it as an application principal. PostgreSQL 18 uses the parent /var/lib/postgresql volume location; do not substitute the pre-18 data path.

## 6. Validate and start

Review the source compose.yaml at the exact commit. Run the following in the same verified shell and directory:

```sh
labcompose config --quiet
labcompose config --images
labcompose config --services
labcompose config --networks
```

Expected two exact approved digest references, services postgres and nats, and the database/broker networks. A successful config check is not proof of running security. Do not print the full interpolated configuration or environment. Stop if any unexpected service or identity appears.

```sh
labcompose up -d --pull never
labcompose ps -a
labcompose logs --tail 50 postgres nats
```

If startup fails, preserve the output. Wait for the PostgreSQL health check to report healthy within the predeclared deadline (the configured 5-second interval and 12 retries are not an absolute startup guarantee). If it does not, stop and inspect logs. NATS must be running and the actual logs must establish JetStream startup. NATS has no configured healthcheck here. Running status alone is insufficient.

## 7. Verify actual containers, networks and volumes

Use the actual IDs from the approved project, not guessed names. For each service there must be exactly one container. Keep evidence private and redact addresses/IDs before publication.

```sh
PG_ID=$(labcompose ps -q postgres)
NATS_ID=$(labcompose ps -q nats)
test -n "$PG_ID" && test -n "$NATS_ID"
labdocker inspect --format '{{.Name}} {{.State.Status}} {{.Image}} {{json .HostConfig.PortBindings}} {{json .NetworkSettings.Ports}}' "$PG_ID" "$NATS_ID"
labdocker inspect --format '{{.Name}} {{json .NetworkSettings.Networks}}' "$PG_ID" "$NATS_ID"
labdocker inspect --format '{{.Name}} {{json .Mounts}}' "$PG_ID" "$NATS_ID"
labdocker network ls --filter label=com.docker.compose.project=dai-messaging-lab
labdocker volume ls --filter label=com.docker.compose.project=dai-messaging-lab
```

Inspect the two actual project networks by their verified IDs using `labdocker network inspect <reviewed-network-ID>`. Confirm internal=true, only the intended member in each, distinct nonoverlapping ranges and no other attachment. Inspect the named volume mounts and compare the runtime image IDs with section 4. HostConfig.PortBindings must be empty/null and NetworkSettings.Ports must contain no mapped host ports (an exposed but unmapped container port may appear with null bindings). An unexpected peer, host publication or wrong image is FAIL; stop both services. Host/daemon access is privileged and not addressed by internal network membership. Confirm actual prohibited paths from the approved controlled environment under the G01 protocol, without adding a container to either network.

## 8. Verify service versions and run the SQL fixture

```sh
labcompose exec -T postgres pg_isready -U fixture_admin -d dai_fixture
labcompose exec -T postgres psql -X -v ON_ERROR_STOP=1 -U fixture_admin -d dai_fixture -Atc 'SHOW server_version;'
labcompose exec -T nats nats-server -v
labcompose exec -T postgres psql -X -v ON_ERROR_STOP=1 -U fixture_admin -d dai_fixture -Atc "SELECT to_regclass('public.jobs'), to_regclass('public.outbox');"
```

Check actual versions against approved candidate identities. The last query should print two empty fields separated by a pipe on a new database. If either table exists, do not apply schema.sql again. This is a local administrative fixture, not proof of remote password enforcement.

Apply the schema only once. Do not continue to the smoke fixture after a nonzero exit.

```sh
labcompose exec -T postgres psql -X -v ON_ERROR_STOP=1 -U fixture_admin -d dai_fixture < schema.sql
labcompose exec -T postgres psql -X -v ON_ERROR_STOP=1 -U fixture_admin -d dai_fixture < smoke.sql
labcompose exec -T postgres psql -X -v ON_ERROR_STOP=1 -U fixture_admin -d dai_fixture -Atc 'SELECT (SELECT count(*) FROM jobs), (SELECT count(*) FROM outbox);'
```

Expected: schema exit 0, smoke exit 0 and notice sequential ledger fixture passed, final query 0|0. The fixture deliberately rolls back synthetic rows. It tests sequential idempotency, conflict, claim, expiry, stale generation/fence, terminal commit and outbox invariants. It assumes READ COMMITTED. It does not implement authenticated dispatch, real artifact verification, concurrent transactions, broker delivery or worker revocation. No observed runtime results exist at this revision.

## 9. Stop, restart and preserve evidence

```sh
labcompose stop
labcompose ps -a
labdocker volume ls --filter label=com.docker.compose.project=dai-messaging-lab
```

Confirm both services stopped and expected named volumes remain. This is a preservation check, not a backup. To rehearse a bounded restart in the same authorized project, keep the same images, context, secret and volumes:

```sh
labcompose start
labcompose ps -a
```

Repeat readiness, image/network verification and the SQL smoke fixture (not schema.sql), verify counts and stop again. A missing table or unexpected row is a failure; do not reinitialize to manufacture success. This restart is a smoke-level persistence observation, not the J11 integrated backup/restore test. Retain the private evidence and follow the approved isolated restore procedure separately. Never use down -v, prune, Desktop factory reset or deletion of an existing project as routine troubleshooting.

| Symptom | First check |
|---|---|
| Daemon unavailable | Explicit context, approved operator access and engine status |
| Image missing or incompatible | Approved digest, local platform, pull evidence |
| Secret mount failure | Approved file location, owner/mode and image entrypoint |
| PostgreSQL unhealthy | Sanitized logs, resource limits, volume destination and initialization status |
| Unexpected NATS peer or published port | Stop project, inspect resolved source and actual attachment |
| SQL nonzero exit or residual rows | Preserve stderr and state, investigate exact failing invariant |

## 10. Record G03 acceptance

Use J01–J03 in [job acceptance](../../validation/job-acceptance.md) and the [evidence procedure](../reference/README.md#preserve-the-run-evidence). Record exact source commit, image and config identities, context class, actual exits, container/network/volume checks, timestamps, log hashes and independent reviewer. Capture actual Docker Images, Containers, Logs and Inspect views or CLI equivalent at CAP-01–05/CAP-39 in the [visual walkthrough](../../walkthrough/README.md). Upstream screenshots illustrate the interface only. No captures or runtime tests have been performed in this pass. J04–J12 remain mandatory for later integrated implementation and recovery. No gate is promoted. See [GUIDE-04 static verification](../../validation/guide-04-compose-readiness.md).
