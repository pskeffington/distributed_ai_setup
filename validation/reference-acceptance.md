# Reference implementation acceptance

Static design preflight: 11 checks passed; 13 stage gates unaccepted and five explicit lock blockers. No services started. [Observed output](evidence/reference-preflight.json).

| Gate group | Acceptance evidence required | State |
|---|---|---|
| REF01 | Register structure, dependencies and lock-format checks | PASS, static evaluation |
| REF02 | Clean environment offline rerun and complete dependency inventory | NOT RUN |
| REF03 | Network/identity gates and separate Compose/K3s smoke executions | NOT RUN |
| REF04 | Real scoped identities, approval, concurrent job ledger/outbox and artifact service | NOT RUN |
| REF05 | MCP + model integration with approved dependencies and correct result | NOT RUN |
| REF06 | Epoch-aware recovery, former-writer fencing, revocation and actual restore | NOT RUN |
| REF07 | End-to-end metrics, actual captures, independent security/release acceptance | NOT RUN |

Use [machine-readable register](../planning/build-readiness.json) for dependencies and blockers. No self-acceptance or automatic production promotion. If a gate fails, stop that stage, preserve evidence, and restore the reviewed isolated baseline without resurrecting revoked grants. Real deployment requires separate authorization.

IMP-01 follow-up: REF02 remains incomplete. See [actual eleven-program regression](imp-01-regression.md). No clean checkout or independent acceptance.

IMP-01b: 13 tree-mode self-tests passed; unresolved lock and malformed/missing inventory controls tested. REF02 remains incomplete. [Evidence](imp-01b-preflight.md).
