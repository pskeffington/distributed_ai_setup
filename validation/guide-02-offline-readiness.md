# GUIDE-02 — Canonical offline readiness and source reconciliation

Date: 2026-12-07. Baseline: `be0f06d907bc401b6089b718e4e9d6facbac89671aa428cd09c8d1994460252c`. Scope: existing home lab and R0 reference documentation. No component, profile, dependency lock, acceptance state or fixture implementation changed.

## Findings and correction

The reference command table omitted the causal-order fixture recorded in IMP-01. The CPU DDP command did not consistently select the Python 3 environment or reproduce the observed OMP thread setting. The beginner guide did not show how to select an exact reviewed checkout and collect each actual command exit. Corrected the single canonical command table and linked it from the home lab guide. Added observed expected invariants and private evidence collection guidance.

## Verification

Source: [historical IMP-01 machine-readable record](evidence/imp-01-regression.json). Compared each recorded SHA-256 Git blob identity to the complete recursive Git tree at the exact baseline using the GitHub connector. No truncated tree response.

| Input | Baseline identity matches historical record |
|---|---|
| `examples/worker/worker_fixture.py` | PASS |
| `examples/storage/storage_fixture.py` | PASS |
| `examples/benchmark/bench.py` | PASS |
| `examples/parallelism/ddp_fixture.py` | PASS |
| `examples/check-causal-order.mjs` | PASS |
| `examples/inference/memory-model.mjs` | PASS |
| `examples/parallelism/parallel-model.mjs` | PASS |
| `examples/federated/fedavg-fixture.mjs` | PASS |
| `examples/mcp/tool-policy.mjs` | PASS |
| `examples/recovery/recovery-fixture.mjs` | PASS |
| `examples/access-control/policy-fixture.mjs` | PASS |
| `security/access-policy.json` | PASS |

The comparisons establish source object identity, not runtime correctness. Local `git ls-remote https://github.com/pskeffington/distributed_ai_setup.git HEAD` failed DNS resolution. Git, Python 3, Node and OpenSSL were available in the execution container, Docker and kubectl were not found on PATH. No clean checkout, fixture rerun, container startup, cluster startup or independent review occurred. No root AGENTS.md or workflow files were present in the inspected baseline tree.

## Disposition

- Documentation: corrected canonical offline command coverage and execution/evidence instructions.
- G00: PARTIAL, unchanged. G01–G12: unchanged.
- Next owner: build/QA reviewer. Obtain an authorized clean checkout, verify approved target toolchains, run both ordinary preflight modes and all eleven fixtures, reconcile actual output and independent review.
- No deployment approval, no source or lock modifications, no release claim.

[Canonical procedure](../examples/reference/README.md) · [Home lab guide](../walkthrough/home-lab.md) · [IMP-01 backlog](../planning/implementation-backlog.md)
