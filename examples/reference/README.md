# Reference build — staged entry point

Use only an approved disposable environment. The profiles are independent smoke demonstrations until integration gates close. Never run all example commands blindly.

New to deployment? Follow the [small home lab walkthrough](../../walkthrough/home-lab.md) for the equipment inventory, staged learning order and gate-by-gate navigation. The procedures and acceptance rules below remain canonical.

## Step 0: checkout and inspect

From an authorized checkout at a reviewed commit:

```sh
git rev-parse HEAD
git status --short
python3 --version
node --version
node examples/reference/preflight.mjs --self-test
node examples/reference/preflight.mjs
```

Preflight exit 2 means structurally valid but deployment blocked (the expected state); exit 1 means invalid structure or an execution error. Self-test exits 0 on its baseline checks. It never emits a deploy-ready decision. The exact functions were executed in JavaScript evaluation using the repository lock contents and tree membership; the Node CLI wrapper has not been run. [Observed output](../../validation/evidence/reference-preflight.json). No credential inspection, host probing, network calls or installation by this script.

## Step 1: offline fixtures

| Fixture | Command from root | Prerequisite |
|---|---|---|
| Worker TLS | python3 examples/worker/worker_fixture.py | Python and approved OpenSSL CLI |
| Storage | python3 examples/storage/storage_fixture.py | Python, private temp directory |
| Access | node examples/access-control/policy-fixture.mjs | Node with ES modules |
| MCP intent | node examples/mcp/tool-policy.mjs | Node with ES modules |
| Recovery | node examples/recovery/recovery-fixture.mjs | Node with ES modules |
| Memory | node examples/inference/memory-model.mjs | Node with ES modules |
| Parallel model | node examples/parallelism/parallel-model.mjs | Node with ES modules |
| Federation | node examples/federated/fedavg-fixture.mjs | Node with ES modules |
| CPU DDP | python -m torch.distributed.run --standalone --nproc-per-node=2 examples/parallelism/ddp_fixture.py | Approved compatible CPU PyTorch; isolated rendezvous |
| IPC benchmark | python3 examples/benchmark/bench.py | Python, bounded test environment |

Read each fixture README first. These are not all freshly rerun by this pass; preserve actual command, exit and evidence. Timing varies.

## Step 2: dependencies, network and access

Complete [dependency register](../../planning/dependency-register.md), [network acceptance](../../validation/network-acceptance.md), and the applicable [access-control gates](../../validation/access-control-acceptance.md). Resolve image digests and verify exact platform; preserve approved artifacts. Configure no live network or credentials from this guide.

## Step 3: Docker Compose smoke

Follow [Compose procedure](../compose/README.md) in the approved engine context. Confirm exact context with docker context show; verify Docker and Compose versions. Resolve candidate tags to approved digests, stage those images and generate the disposable secret according to that procedure. In examples/compose, run docker compose -p dai-messaging-lab config --quiet before startup. Do not print interpolated secret-bearing configuration. Then use the documented up, ps, logs, version and SQL smoke commands. Verify no host ports, separate internal networks and actual database result. Stop using the documented stop command, preserve volumes. Do not connect this unauthenticated broker to other containers or remote clients. CAP-39: actual config check, service list and SQL fixture evidence.

## Step 4: K3s smoke

Use a separate approved clean Linux VM. Follow [pinned K3s runbook](../k3s/README.md), verify artifacts, start foreground server, inspect nodes and system pods, then apply the restricted namespace and network policies and run the approved digest-pinned arithmetic job. Check actual denied and allowed traffic. Before later RBAC tests, use the exact authorized fixture identity and explicit cluster context; kubectl auth can-i is only an API authorization check. Validate admission and data plane separately. CAP-40: actual node/pod readiness, policy denial and job completion. Keep the approved Desktop Kubernetes profile separate.

## Step 5: integrated build (blocked)

Implement the unresolved interfaces in [Chapter 17](../../chapters/17-reference-implementations.md). Do not expose the isolated Compose smoke broker or combine manifests to improvise a production stack. Verify service identity, grants, current recovery incarnation, durable dispatch, artifact scope, model output and bounded resources. CAP-41: authenticated submission through MCP, worker execution, verified result and redacted audit. CAP-42: isolated restore and rejection of pre-restore attempts. No such screenshots exist yet.

[Acceptance](../../validation/reference-acceptance.md) and [visual walkthrough](../../walkthrough/README.md). No deployment or dependency installation performed.

## IMP-01 regression follow-up

[Regression report](../../validation/imp-01-regression.md): actual Python and Node CLI runs for eleven programs, six matching historical JSON outputs. The full preflight wrapper is still unrun because complete checkout is unavailable. No deployment authorization.

## IMP-01b tree-inventory verification

The revised preflight self-test also exercises synthetic resolved and unresolved locks. An optional `--tree-inventory=<path>` accepts SHA-256 Git tree metadata from a trusted connector at the exact input revision, verifies the three local input blobs, and checks evidence path membership only. It never establishes a clean checkout or authorization. Run both ordinary local modes on a full checkout before accepting G00. Do not reuse stale inventories. [Observed follow-up](../../validation/imp-01b-preflight.md).
