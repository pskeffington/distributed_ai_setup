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

## Staged network and access closure

REF03 covers G01 network-stage transport, G05 issuer/grant authority and R1/R2 smoke checks, not later unavailable application paths. REF04–REF05 include actual service controls at G06–G08. REF06–REF07 require actual integrated and failure-time retests at G10–G11 and independent reconciliation at G12. See the [network schedule](network-acceptance.md) and [access schedule](access-control-acceptance.md). Each case/gate scope must pass before its assigned gate is accepted; only genuinely absent optional VPN/overlay subcases may receive an independently reviewed nonapplicability disposition. No live case has been accepted.
