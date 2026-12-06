# Disposable Docker Compose service setup

This smoke lab is intentionally isolated: no published ports, no shared network between the two services, no broker authentication and no real data. It is for service boot and sequential DB invariants only, not integrated messaging or a deployment profile. Never add other containers or connect this unauthenticated broker to a shared network. Use an authorized disposable VM or dedicated development engine. Docker Desktop is optional; Linux Docker Engine with Compose v2 is sufficient.

## 1. Install and inspect

Use the [official Engine installation guide](https://docs.docker.com/engine/install/) or [Desktop installation guide](https://docs.docker.com/desktop/). Select an approved version for the OS and architecture. Record installed versions and confirm the daemon context is the intended disposable environment:

```sh
docker context show
docker version
docker compose version
```

Do not change Docker socket permissions or point these commands at production. See [visual walkthrough](../../walkthrough/README.md) for UI checkpoints.

## 2. Approve image digests and secret

The reference candidates are PostgreSQL 18.7 and NATS 2.15.3-alpine (see versions.lock.json). Resolve each official tag using the registry or `docker buildx imagetools inspect`; select and verify the immutable manifest for the target platform, check license, provenance and advisories. The candidate versions are pinned, digest values are not yet approved. Set POSTGRES_IMAGE and NATS_IMAGE to the full image names with approved @sha256 digests. Pull these exact references only over an authorized path before starting. No automatic image pulls during Compose execution.

In this directory, create an untracked secret only once:

```sh
set -eu
umask 077
mkdir -p .secrets
test ! -e .secrets/db-password
openssl rand -hex 32 > .secrets/db-password
```

Verify the source file is accessible to the intended container entrypoint and not accessible to unrelated users. The PostgreSQL initialization user is privileged inside this disposable fixture only. Do not reuse it as a production application identity. Never commit secret files or print them.

## 3. Validate and start

```sh
set -eu
for image in "${POSTGRES_IMAGE:?set approved digest}" "${NATS_IMAGE:?set approved digest}"; do
  printf '%s\n' "$image" | grep -Eq '^[^[:space:]@]+@sha256:[0-9a-f]{64}$'
  docker image inspect "$image" >/dev/null
done
docker compose -p dai-messaging-lab config --quiet
docker compose -p dai-messaging-lab up -d --pull never
docker compose -p dai-messaging-lab ps
docker compose -p dai-messaging-lab logs --tail 50 postgres nats
```

Inspect both service states in Docker Desktop if used. Check PostgreSQL readiness and actual versions before applying SQL; readiness is not proof of authentication or correct durable storage. Verify no published ports. The PostgreSQL 18 image requires the named volume at /var/lib/postgresql, not the pre-18 data path. NATS logs must indicate JetStream startup. No external port is needed.

```sh
docker compose -p dai-messaging-lab exec -T postgres pg_isready -U fixture_admin -d dai_fixture
docker compose -p dai-messaging-lab exec -T postgres psql -U fixture_admin -d dai_fixture -Atc 'SHOW server_version;'
docker compose -p dai-messaging-lab exec -T nats nats-server -v
```

Confirm the intended releases. Apply the migration once to the empty fixture database, then run the rollback-only smoke test:

```sh
docker compose -p dai-messaging-lab exec -T postgres psql -X -v ON_ERROR_STOP=1 -U fixture_admin -d dai_fixture < schema.sql
docker compose -p dai-messaging-lab exec -T postgres psql -X -v ON_ERROR_STOP=1 -U fixture_admin -d dai_fixture < smoke.sql
```

Expected notice: sequential ledger fixture passed. This is an expected observation, not recorded execution. The SQL fixture assumes the default READ COMMITTED transaction isolation. On stricter isolation levels handle serialization failures by retrying the whole transaction. Do not repeatedly apply schema.sql to an existing database.

## 4. Stop and preserve state

```sh
docker compose -p dai-messaging-lab stop
```

Keep volumes, sanitized logs and test results. Do not use down -v, prune or cluster reset as routine rollback. No integrated publisher, worker, renewal/cancellation API, auth configuration or NATS client is provided. Production and Kubernetes manifests are deliberately deferred until identity, persistent volumes and restore gates are satisfied. See [acceptance protocol](../../validation/job-acceptance.md).
