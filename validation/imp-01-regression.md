# IMP-01 — Offline regression and evidence reconciliation

**PARTIAL / BLOCKED for G00 acceptance.** Baseline d5831f3132173bcad2ec48a0b377484c3f80c47773bd472e20d6896245dee1e4, 2026-12-06.

Direct Git access failed DNS resolution in the execution container. Instead, retained sources and connector-reconstructed files were verified byte-for-byte against baseline SHA-256 Git object identities. Eleven programs were run with actual Python/Node CLI, no dependency installs and no test weakening. Python 3.13.5, OpenSSL 3.5.5, Node.js 22.16.0, PyTorch 2.10.0+cpu, Linux x86-64. All executed programs exited 0. One repository-dependent preflight CLI remains unrun. This is not a fresh checkout, independently isolated toolchain or independent review.

| Program | Observed result |
|---|---|
| [worker_fixture.py](../examples/worker/worker_fixture.py) | 7 unittest tests passed |
| [storage_fixture.py](../examples/storage/storage_fixture.py) | 7 unittest tests passed |
| [bench.py](../examples/benchmark/bench.py) | 9 trials; 288 timed and 72 warmup echoes |
| [ddp_fixture.py](../examples/parallelism/ddp_fixture.py) | 2 CPU ranks; sample-weighted gradient 15.333333333333 equals reference |
| [check-causal-order.mjs](../examples/check-causal-order.mjs) | 14 causal pairs; converse counterexample |
| [memory-model.mjs](../examples/inference/memory-model.mjs) | 14 assertions |
| [parallel-model.mjs](../examples/parallelism/parallel-model.mjs) | 14 assertions |
| [fedavg-fixture.mjs](../examples/federated/fedavg-fixture.mjs) | 15 assertions |
| [tool-policy.mjs](../examples/mcp/tool-policy.mjs) | 18 checks |
| [recovery-fixture.mjs](../examples/recovery/recovery-fixture.mjs) | 26 checks |
| [policy-fixture.mjs](../examples/access-control/policy-fixture.mjs) | 27 checks |
| [preflight.mjs](../examples/reference/preflight.mjs) | BLOCKED — complete checkout unavailable; earlier static evidence retained |

Seven JavaScript CLI programs now have actual execution evidence. All six with historical JSON results matched canonical SHA-256 after projection of prior result fields (recursive sorted object keys, array order retained, compact JSON). Source SHA-256 values for all four Python programs agree with earlier recorded hashes. Git object IDs and new stdout/stderr output hashes are preserved in the [machine-readable regression record](evidence/imp-01-regression.json); output hashes identify the observed raw output bytes, not a requirement that timing/log order repeat.

## Python observations

Worker: 7 tests in 0.431 s, OK. Storage: 7 tests in 0.007 s, OK. CPU DDP: two Gloo ranks each connected to one peer, distributed and reference gradients both 15.333333333333. IPC: 9 trials, 288 timed and 72 warmup exchanges; no mismatches. [New raw IPC results](evidence/imp-01-ipc.json). Do not replace previous benchmark observations or infer a performance change without controlled independent runs.

| Payload | Median trial p50 (us) | Median trial p95 (us) | Median trial useful echo MiB/s |
|---:|---:|---:|---:|
| 64 B | 23.145 | 45.249 | 2.330 |
| 4096 B | 17.657 | 42.904 | 178.233 |
| 1048576 B | 511.641 | 1185.195 | 1815.703 |

## Open gates

- Obtain full clean checkout at exact revision and execute preflight self-test and blocked normal run (expected exit 2 at current readiness). Verify the real evidence paths, not substitutes. Review the preflight's baseline-specific expected blocker count when locks change.
- Repeat full suite in a reviewed clean environment with pinned runtime/wheel and package provenance. Independent QA remains unassigned.
- Docker, kubectl, psql and nats-server absent from PATH. No integrated, network, model, GPU or production tests performed.
- All 13 deployment gates remain unaccepted and five explicit lock blockers unresolved. G00 remains PARTIAL; IMP-01 is not accepted. Next executable work is completion of IMP-01 clean-checkout/preflight and independent toolchain verification, then IMP-02 dependency locks.

[Reference acceptance](reference-acceptance.md) | [Implementation backlog](../planning/implementation-backlog.md).

Follow-up: [IMP-01b](imp-01b-preflight.md) verifies retained log hashes and runs revised preflight in explicit tree-inventory mode; local clean-checkout gate remains open.


GUIDE-02 follow-up: [source reconciliation and complete operator command sequence](guide-02-offline-readiness.md). All eleven program Git blob identities and the access-policy input match the reviewed merged baseline. Fresh checkout and independent execution remain blocked.
