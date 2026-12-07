# Home lab deployment walkthrough

Status: procedure draft, 2026-12-07. Runtime acceptance pending. This walkthrough follows the existing R0–R4 profiles in [Chapter 17](../chapters/17-reference-implementations.md). It adds no runtime, service, network protocol or deployment profile. The same access controls, dependency locks and acceptance gates apply to small installations.

## 1. Understand the system before buying hardware

A distributed AI system assigns work to independently executing computers over a network. A switch or wireless mesh supplies connectivity, not shared memory. Two workers can process separate requests in parallel, but their RAM is not pooled by default. A Kubernetes node is a Linux cluster participant; a native macOS inference worker is an application participant and does not need to become a Kubernetes node.

Start with [mathematical foundations](../chapters/01-foundations.md), [network communication](../chapters/02-network-communication.md), [distributed systems](../chapters/03-distributed-systems.md) and [heterogeneous workers](../chapters/08-heterogeneous-workers.md). For this walkthrough, a successful arithmetic fixture establishes execution, not AI capability. Model correctness and measured throughput are later, separate gates.

The following are logical roles. They need not be separate physical computers in a disposable smoke lab. Co-location reduces failure isolation and is not evidence of high availability.

| Existing equipment | Initial purpose | Later purpose |
|---|---|---|
| Existing administrative computer | Git checkout, offline fixtures, gateway administration, evidence | Authorized client and separate administrative access |
| Existing Linux host or disposable Linux VM | R1 Docker Compose smoke | Separate R2 K3s VM; site-local services after R3 implementation |
| Existing Mac or Linux computer | R0 worker fixture | Native macOS or Linux compute worker using the authenticated job protocol |
| Existing router and switch | Isolated network and management recovery | Existing UniFi segmentation and reviewed service flows |
| Optional additional worker | Not needed for R0–R2 | Independent job execution and multi-worker performance tests |

A single physical machine with separate disposable VMs is sufficient to attempt the early smoke stages if supported resources are available. It does not prove cross-host performance, physical failure recovery or independent security boundaries. Add physical workers only after measuring the first authorized workload. Do not purchase a GPU or dedicated server based solely on model parameter count. See [inference memory estimates](../chapters/09-distributed-inference.md) and [performance](../chapters/15-performance.md).

### Learning and execution order

```mermaid
flowchart TD
  A["Foundations and equipment inventory"] --> B["R0: offline fixtures / G00"]
  B --> C["G01: network acceptance"]
  B --> D["G02: approved dependencies"]
  C --> E["R1: Compose smoke / G03"]
  D --> E
  C --> F["R2: K3s smoke / G04"]
  D --> F
  C --> G["G05: identity and access"]
  D --> G
  E --> H["G06: durable jobs and workers"]
  G --> H
  H --> I["G07: artifact service and recovery"]
  I --> J["G08: MCP"]
  I --> K["G09: model runtime"]
  J --> L["R3: site-local integration / G10"]
  K --> L
  F --> L
  L --> M["G11: performance and recovery"]
  M --> N["G12: independent acceptance and authorization"]
  N --> O["R4: separately gated multi-site pilot"]
```

This diagram summarizes the existing gate register; it is not a new network topology. See [architecture atlas](../diagrams/README.md) for physical and logical deployment diagrams and [machine-readable readiness](../planning/build-readiness.json) for authoritative dependencies and states.

## 2. Record the starting environment

Use a disposable, authorized test environment and synthetic data only. Keep the following worksheet in a restricted local record, not in a public commit.

| Field | Record before continuing |
|---|---|
| Host and VM roles | Alias, OS release, architecture, CPU, RAM, free disk, accelerator if present |
| Runtime support | OS/architecture compatibility, virtualization availability, driver and model support |
| Network | Gateway/controller release, switch capabilities, management recovery, lab VLANs, approved DNS and time, nonoverlapping IPv4/IPv6 and pod/service ranges |
| Change authority | Authorized operator, independent reviewer, approved window, rollback method |
| Evidence | Exact repository commit, toolchain versions, command, UTC timestamp, actual output and exit status |

Run the relevant read-only inventory commands on each intended host. Linux and macOS commands differ.

```sh
# Both Linux and macOS
uname -srm
df -h .
git --version
python3 --version
node --version
```

```sh
# Linux only
cat /etc/os-release
lscpu
free -h
ip -br addr
ip route
ip -6 route
```

```sh
# macOS only
sw_vers
sysctl -n hw.memsize
system_profiler SPHardwareDataType
ifconfig
netstat -rn
```

Do not publish raw hardware serial numbers, routes or interface identifiers. If a command is unavailable, record that fact rather than assuming compatibility. Review official installation instructions linked in the [Docker walkthrough](README.md) and [K3s runbook](../examples/k3s/README.md). Choose versions through the existing [dependency acquisition procedure](../planning/dependency-acquisition.md); do not install an arbitrary current release to bypass a lock.

## 3. R0 — checkout and offline learning

On the administrative computer, use a new directory. Inspect the repository at a reviewed commit, not an unknown moving branch tip.

```sh
git clone https://github.com/pskeffington/distributed_ai_setup.git
cd distributed_ai_setup
git rev-parse HEAD
git status --short
```

Compare the returned commit against the reviewed revision and stop if different. Follow [reference Step 0](../examples/reference/README.md) for the two preflight commands and their exit meanings. Exit 2 for normal preflight is an expected deployment blocker, not permission to deploy. An unexpected exit 1 requires investigation.

After approving the fixture toolchains, use the existing reference Step 1 table. For a first exercise, run the worker fixture and analytical inference fixture separately:

```sh
python3 examples/worker/worker_fixture.py
node examples/inference/memory-model.mjs
```

Record actual exits and sanitized output. Continue with storage, access, MCP policy, recovery, parallelism, federation and benchmark fixtures in the reference table. The CPU DDP fixture has an additional approved PyTorch dependency. Run every required fixture for G00; the first two are not a substitute. Compare against [IMP-01 evidence](../validation/imp-01-regression.md) and [IMP-01b evidence](../validation/imp-01b-preflight.md). The ordinary clean-checkout reproduction remains unaccepted.

**Checkpoint:** G00 requires actual clean-checkout execution, source reconciliation and independent reproduction. Do not promote a prior transcript or expected output to a new test result.

## 4. G01 — build the isolated network

Use the existing [Chapter 4 topology and flow contract](../chapters/04-network-infrastructure.md). No public port forwarding is needed. Keep household devices outside the test environment. A small lab still requires separation of management, client, services, workers, storage and guest access according to the applicable role boundaries.

1. Back up the gateway configuration and confirm independent console or management access before changing rules.
2. Check the installed UniFi release against the chapter's version-specific source references. Create the isolated lab networks one at a time, assign switch access ports, and restrict tagged uplinks. Verify DHCP, approved DNS and routing before connecting a workload. The chapter's VLAN IDs and addresses are synthetic examples, not settings to apply blindly.
3. Apply the reviewed F01–F11 flow contract only to required endpoints. Keep unused flows closed. Do not give the worker direct database, storage backend or administrative access. Preserve host firewall and same-segment protections.
4. From an approved test client, verify both permitted and denied paths using controlled reachable endpoints. Test IPv4 and IPv6, DNS, lateral access and management recovery under [N01–N14](../validation/network-acceptance.md). Mark inapplicable optional overlay/VPN cases with rationale and reviewer disposition; do not silently skip required controls.
5. For an initial single-site build, defer remote access. Follow [Chapter 5](../chapters/05-private-overlays.md) before adding private overlays. An overlay is not application authorization.

**Checkpoint:** permitted paths work, denied paths fail against a known reachable service, no unintended egress, and recovery is demonstrated. If the operator cannot independently verify an access restriction, keep the protected service offline.

## 5. G02 — resolve dependency locks before startup

Open the [dependency register](../planning/dependency-register.md) and [acquisition procedure](../planning/dependency-acquisition.md). Record the selected OS and toolchain, architecture, source, immutable digest, license, advisory disposition and reviewer for every required artifact. For R1 resolve the existing PostgreSQL and NATS candidates, not alternatives. For R2 use the existing K3s release and publisher hashes, then approve the separate arithmetic workload image.

A tag is a name that may move; an immutable digest identifies specific bytes. Record the platform manifest separately from the image index and config. The existing Compose and K3s lock files contain unresolved fields. Do not fill them with guesses. The acquisition procedure specifies metadata inspection and subsequent verification.

**Checkpoint:** G02 accepted only when the target-specific dependency evidence is reviewed. No container or cluster startup before required network/dependency gates.

## 6. R1 — Docker Compose, one isolated service exercise

Use the exact [Compose runbook](../examples/compose/README.md). Docker Engine/Compose on supported Linux or Docker Desktop on a supported development OS are existing choices. On a Mac, the Docker engine runs Linux containers in its managed VM; do not infer native accelerator support from it.

From the repository root, enter the existing example:

```sh
cd examples/compose
docker context show
docker version
docker compose version
```

Confirm the intended disposable context. Stage the approved digest-pinned images and create the disposable password file using the runbook. Keep credentials outside Git. Follow its configuration check, startup, readiness, version and SQL commands in order. Do not connect the unauthenticated NATS smoke service to another container or publish any port. The two service networks are intentionally separate.

| What the learner should see | What it establishes |
|---|---|
| Compose configuration check exits 0 | Configuration resolves, not runtime security |
| Both intended containers running, verified versions, no published ports | Isolated service startup |
| PostgreSQL readiness and actual sequential ledger fixture notice | Bounded sequential database invariant, not concurrency or integration |
| NATS startup log includes JetStream | Broker capability startup, not authenticated delivery |

Use Docker Desktop Images/Containers views or CLI equivalents in [walkthrough A](README.md#a-docker-installation-and-image-inspection). Record CAP-01–05 and CAP-39. Stop using the runbook's stop command, preserving volumes and evidence. A failed startup requires investigation, not privileged mode, broad ports or deletion of state.

**Checkpoint:** G03 and applicable [job acceptance](../validation/job-acceptance.md) smoke cases. Integrated job gates remain open.

## 7. R2 — Kubernetes/K3s, separate clean Linux VM

Use [Chapter 6](../chapters/06-kubernetes-k3s.md) and the [pinned K3s runbook](../examples/k3s/README.md). Kubernetes schedules workloads; K3s is the chosen site-local Kubernetes distribution. Docker Desktop Kubernetes is a separate optional development exercise, not the R2 reference environment. Do not add native macOS hosts as K3s nodes.

1. Create a separate authorized disposable Linux VM, establish a console recovery path and review kernel, architecture, cgroups, resources and networking.
2. In the K3s example directory, download the release-specific binary and air-gap archive using the existing staging procedure. Verify both hashes against the recorded lock and review provenance.
3. Follow the foreground startup procedure. Preserve existing installations, do not overwrite kubeconfig or expose the API. Inspect actual node/pod readiness and the readyz response in a second console.
4. Apply the restricted namespace, default-deny policies and approved DNS exception in the documented order. Verify admission, then actual allowed and denied traffic using the [cluster acceptance protocol](../validation/cluster-acceptance.md).
5. After selecting the approved nonroot workload digest, run the arithmetic Job. Its expected output is fixture=42; retain actual completion, logs, digest and exit evidence. It is not an AI inference result.
6. Stop and recover using the documented disposable-VM procedure. The single foreground server is not HA or a persistent service deployment.

See [walkthrough C](README.md#c-k3s-linux-reference-path) for CAP-08–12 and CAP-40. Keep R1 and R2 isolated; do not copy the unauthenticated smoke broker into Kubernetes.

**Checkpoint:** G04 requires runtime and policy evidence, not merely manifest validation or a Ready node.

## 8. R3 — integrate only the existing architecture

The integrated implementation is blocked. The learner must not combine the smoke examples to simulate a deployed AI service. The remaining build order is explicit:

| Gate | Existing component and required acceptance |
|---|---|
| G05 | [Identity and grant authority](../security/README.md): scoped credentials, no self-grants, deny tests, revocation and audit. A sole operator cannot provide independent acceptance alone. |
| G06 | [Jobs and scheduling](../chapters/07-messaging-job-scheduling.md) and [worker protocol](../examples/worker/protocol.md): implement authenticated dispatch, canonical job IDs, generation/fence checks, durable outbox and recovery incarnation. |
| G07 | [Storage](../chapters/13-distributed-storage.md): scoped immutable artifacts, backup/restore, former-writer rejection. |
| G08 | [MCP](../chapters/12-mcp-agents.md): approved SDK and gateway, authorization, exact approval consumption and denied tool calls. |
| G09 | [Inference](../examples/inference/README.md): approve runtime/model/tokenizer/backend, bounded synthetic request, correctness and resource measurements. |
| G10 | [Reference integration](../chapters/17-reference-implementations.md): actual site-local manifests, identity/RBAC, network policy, storage, device allocation, authenticated job/result/audit. |
| G11 | [Recovery](../validation/recovery-acceptance.md) and [performance](../validation/performance-acceptance.md): controlled failures, restore, measured RPO/RTO, repeated comparable results. |
| G12 | [Release acceptance](../validation/release-acceptance.md): independent evidence and explicit deployment authorization. |

The operator should learn service identity, least privilege and failure recovery before enabling agent tools. For multi-worker validation, submit equivalent bounded synthetic jobs through the actual authenticated interface once implemented, record worker identities and model hashes, verify output quality, compare repeated single-worker and multiple-worker throughput, and exercise worker loss. Never count an arithmetic smoke job as model correctness, or a successful model response as durable dispatch.

**Completion criterion:** one reviewed site-local R3 deployment has all G00–G12 gates accepted with actual evidence, including deny/revocation tests and recovery. R4 multi-site is optional for the small home lab and separately gated; see [Chapter 16](../chapters/16-multisite-recovery.md). A running container, cluster or model alone is not a validated deployment.

## 9. Evidence and troubleshooting

At every gate record the exact source commit, profile, dependency versions/digests, host role, command, UTC start/end, actual exit, expected vs observed result, log/image hash, state, reviewer and corrective action. Store private raw evidence securely and publish only approved redacted derivatives. Follow the existing [capture register](README.md#d-capture-register), not fabricated screenshots.

| Symptom | First diagnostic | Stop condition |
|---|---|---|
| Preflight exits 2 | Read missing locks and gate states | Do not bypass blockers |
| Compose cannot locate daemon/image | Confirm context, approved digest and platform | Wrong context or image |
| PostgreSQL not ready | Inspect sanitized service logs, volume path and approved secret permissions | Do not reinitialize or delete persistent state |
| K3s node not Ready | Check foreground logs, approved resources, system pods and kernel/network prerequisites | Do not disable host firewall or admit workloads |
| Job Pending/failed | Check events, image availability, resource bounds and restricted admission | Do not relax policy to make the job pass |
| Denied request succeeds | Stop affected admissions, preserve evidence and isolate affected service | Security gate FAIL |
| Restore cannot reject stale work | Keep admissions closed and recover under the approved procedure | Recovery gate FAIL |

See [operations](../operations/README.md) for continuing maintenance. This walkthrough is an educational navigation layer over the existing stack; it has not executed installation or deployment. All gate states remain as recorded in the readiness register.

[Book contents](../README.md) · [Reference build](../examples/reference/README.md) · [Illustrated walkthrough](README.md)
