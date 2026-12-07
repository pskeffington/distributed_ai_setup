# Reference build — staged entry point

Use only an approved disposable environment. The profiles are independent smoke demonstrations until integration gates close. Never run all example commands blindly.

New to deployment? Follow the [small home lab walkthrough](../../walkthrough/home-lab.md) for the equipment inventory, staged learning order and gate-by-gate navigation. The procedures and acceptance rules below remain canonical.

## Step 0: exact revision and toolchain

Read the [home lab inventory](../../walkthrough/home-lab.md#2-record-the-starting-environment) first. Work in an authorized, isolated development environment. Install only approved compatible Git, Python, Node.js and OpenSSL releases using the [dependency acquisition procedure](../../planning/dependency-acquisition.md). The CPU DDP exercise additionally requires an approved CPU PyTorch environment. The recorded reference versions are Python 3.13.5, Node.js 22.16.0, OpenSSL 3.5.5 and PyTorch 2.10.0+cpu on Linux x86-64. They are observed versions, not complete approved dependency locks. Do not assume identical compatibility on macOS or ARM.

Start a fresh checkout from a parent directory that does not contain an existing distributed_ai_setup checkout. Set REVIEWED_COMMIT to the full commit ID approved for this run, not a branch name. The repository currently uses SHA-256 Git object identities; the Git client must support that object format. Stop on clone or checkout error; do not initialize a substitute repository.

```sh
git clone --no-checkout https://github.com/pskeffington/distributed_ai_setup.git &&
cd distributed_ai_setup &&
git switch --detach "${REVIEWED_COMMIT:?set approved full commit ID}" &&
test "$(git rev-parse HEAD)" = "$REVIEWED_COMMIT" &&
test -z "$(git status --porcelain)"
```

From the repository root, confirm the checkout and toolchain. Activate the approved Python environment first if applicable. Keep the same interpreter for Python and PyTorch.

```sh
git rev-parse HEAD
git rev-parse --show-object-format
git status --short
git --version
python3 --version
node --version
openssl version
```

Run both preflight modes separately. The self-test must exit 0. The normal run currently must exit 2 with 13 unaccepted gates and five unresolved lock items. Exit 2 is a structurally valid static report, never a deploy-ready decision. Exit 1 or another unexpected exit requires investigation. If locks or gates legitimately change, reconcile the expected blocker count with the exact revision rather than treating 18 as an invariant.

```sh
node examples/reference/preflight.mjs --self-test
node examples/reference/preflight.mjs
```

Use ordinary local-filesystem mode for clean-checkout reproduction. The historical [tree-inventory mode](../../validation/imp-01b-preflight.md) is not a substitute. The scripts do not authorize or perform installation or deployment.

## Step 1: complete offline fixture sequence

Read the linked fixture procedures before execution. Run from the repository root using the approved interpreter and an isolated environment. The CPU DDP exercise starts two local processes and requires isolated rendezvous traffic. No public listeners, live data or cluster are needed.

| Fixture | Command from repository root | Historical reference observation |
|---|---|---|
| Causal order | `node examples/check-causal-order.mjs` | 14 causal pairs and converse counterexample |
| [Worker TLS](../worker/README.md) | `python3 examples/worker/worker_fixture.py` | 7 tests |
| [Storage](../storage/README.md) | `python3 examples/storage/storage_fixture.py` | 7 tests |
| [Access](../access-control/README.md) | `node examples/access-control/policy-fixture.mjs` | 27 checks |
| [MCP intent](../mcp/README.md) | `node examples/mcp/tool-policy.mjs` | 18 checks |
| [Recovery](../recovery/README.md) | `node examples/recovery/recovery-fixture.mjs` | 26 checks |
| [Memory](../inference/README.md) | `node examples/inference/memory-model.mjs` | 14 assertions |
| [Parallel model](../parallelism/README.md) | `node examples/parallelism/parallel-model.mjs` | 14 assertions |
| [Federation](../federated/README.md) | `node examples/federated/fedavg-fixture.mjs` | 15 assertions |
| [CPU DDP](../parallelism/README.md) | `OMP_NUM_THREADS=1 python3 -m torch.distributed.run --standalone --nproc-per-node=2 examples/parallelism/ddp_fixture.py` | Two CPU ranks; sample-weighted gradient 15.333333333333 matches reference |
| [IPC benchmark](../benchmark/README.md) | `python3 examples/benchmark/bench.py` | 9 trials, 288 timed and 72 warmup exchanges, no mismatches |

Expected exit 0 for each fixture. These observations are from [IMP-01](../../validation/imp-01-regression.md), not a new execution. Compare the actual invariants and counts. Do not require identical timing or log ordering. A missing dependency is BLOCKED, not a passing test. If PyTorch is unavailable, record the other results but leave G00 incomplete.

### Preserve the run evidence

Before running commands, create a private directory outside the checkout with access limited to the operator. Keep actual stdout and stderr, not screenshots alone. For each command, record UTC time, exact command, actual exit and expected result. For example, with a new approved private directory assigned to EVIDENCE:

```sh
umask 077
test -d "${EVIDENCE:?set private evidence directory outside checkout}"
date -u '+%Y-%m-%dT%H:%M:%SZ' > "$EVIDENCE/preflight-self-test.started"
if node examples/reference/preflight.mjs --self-test \
  > "$EVIDENCE/preflight-self-test.stdout" \
  2> "$EVIDENCE/preflight-self-test.stderr"; then
  status=0
else
  status=$?
fi
printf '%s\n' "$status" > "$EVIDENCE/preflight-self-test.exit"
date -u '+%Y-%m-%dT%H:%M:%SZ' > "$EVIDENCE/preflight-self-test.ended"
```

Inspect the files and check status before proceeding. Use distinct filenames for every case and every run. For normal preflight, exit 2 is expected while blockers remain. The other commands expect 0. Keep the repository clean by redirecting all generated output outside it.

Record the commit and tracked source inventory using `git rev-parse HEAD` and `git ls-tree -r HEAD`. Compare fixture source byte identities to the checkout with `git hash-object --no-filters <path>` and `git rev-parse HEAD:<path>`. These Git object IDs differ from raw file SHA-256. For raw log or source byte hashes, use the approved platform hashing utility: `sha256sum <file>` on Linux or `shasum -a 256 <file>` on macOS. Store the environment and dependency verification separately. Repeat `git status --porcelain` after execution and investigate any unexpected changes without deleting evidence.

Use the following row format in the restricted evidence record:

| Case ID | Exact commit | Command / source hash | Expected exit and observation | Actual exit and observation | Raw log hashes | Status | Reviewer |
|---|---|---|---|---|---|---|---|
| R0-PREFLIGHT-SELF | Record | Record | 0, all self-tests pass | Not run | Pending | NOT RUN | Unassigned |
| R0-PREFLIGHT-NORMAL | Record | Record | 2, current blockers reported | Not run | Pending | NOT RUN | Unassigned |
| R0-FIXTURE-* | Record | Record | 0, expected invariant | Not run | Pending | NOT RUN | Unassigned |

Use one distinct row per fixture. PASS describes the individual observed case only. FAIL is an executed discrepancy, BLOCKED a prerequisite or execution restriction, and NOT RUN an unattempted case. These row labels do not replace the canonical G00 gate states. Review the [acceptance protocol](../../validation/reference-acceptance.md). Independent reproduction, toolchain provenance and complete checkout are still required before accepting G00.

## Step 2: dependencies, network and access

Follow the [home lab network build](../../walkthrough/home-lab-network.md) for the ordered UniFi configuration and verification procedure. Complete the [dependency register](../../planning/dependency-register.md) and G01-assigned [network acceptance scopes](../../validation/network-acceptance.md#staged-acceptance-and-execution-timing). Complete actual G05 authority controls separately before worker integration; later service checks follow the [access-control schedule](../../validation/access-control-acceptance.md#stage-allocation). R1/R2 smoke runs do not require yet-unimplemented worker job-claim revocation, which is mandatory at G06 and repeated at G11. Resolve image digests and verify exact platform; preserve approved artifacts. Configure no live network or credentials from this guide.

## Step 3: Docker Compose smoke

Follow [Compose procedure](../compose/README.md) in the approved engine context. Confirm exact context with docker context show; verify Docker and Compose versions. Resolve candidate tags to approved digests, stage those images and generate the disposable secret according to that procedure. In examples/compose, run docker compose -p dai-messaging-lab config --quiet before startup. Do not print interpolated secret-bearing configuration. Then use the documented up, ps, logs, version and SQL smoke commands. Verify no host ports, separate internal networks and actual database result. Stop using the documented stop command, preserve volumes. Do not connect this unauthenticated broker to other containers or remote clients. CAP-39: actual config check, service list and SQL fixture evidence.

## Step 4: K3s smoke

Use a separate approved clean Linux VM. Follow [pinned K3s runbook](../k3s/README.md), verify artifacts, start foreground server, inspect nodes and system pods, then apply the restricted namespace and network policies and run the approved digest-pinned arithmetic job. Check actual denied and allowed traffic. Before later RBAC tests, use the exact authorized fixture identity and explicit cluster context; kubectl auth can-i is only an API authorization check. Validate admission and data plane separately. CAP-40: actual node/pod readiness, policy denial and job completion. Keep the approved Desktop Kubernetes profile separate.

## Step 5: integrated build (blocked)

Implement the unresolved interfaces in [Chapter 17](../../chapters/17-reference-implementations.md). Do not expose the isolated Compose smoke broker or combine manifests to improvise a production stack. Verify service identity, grants, current recovery incarnation, durable dispatch, artifact scope, model output and bounded resources. CAP-41: authenticated submission through MCP, worker execution, verified result and redacted audit. CAP-42: isolated restore and rejection of pre-restore attempts. No such screenshots exist yet.

[Acceptance](../../validation/reference-acceptance.md) and [visual walkthrough](../../walkthrough/README.md). No deployment or dependency installation performed.

## IMP-01 regression follow-up

[GUIDE-02 source reconciliation](../../validation/guide-02-offline-readiness.md) confirms all eleven historical program blob identities and the access-policy input still match the merged home lab baseline. No new fixture execution was performed.

[Regression report](../../validation/imp-01-regression.md): actual Python and Node CLI runs for eleven programs, six matching historical JSON outputs. The full preflight wrapper is still unrun because complete checkout is unavailable. No deployment authorization.

## IMP-01b tree-inventory verification

The revised preflight self-test also exercises synthetic resolved and unresolved locks. An optional `--tree-inventory=<path>` accepts SHA-256 Git tree metadata from a trusted connector at the exact input revision, verifies the three local input blobs, and checks evidence path membership only. It never establishes a clean checkout or authorization. Run both ordinary local modes on a full checkout before accepting G00. Do not reuse stale inventories. [Observed follow-up](../../validation/imp-01b-preflight.md).
