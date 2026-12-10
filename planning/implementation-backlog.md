# Implementation backlog — after chapter drafting

Design work is not runtime acceptance. Dependencies below refer to [build readiness](build-readiness.json); no work item authorizes live changes.

| Work item | Depends on | Accountable role | Exit evidence |
|---|---|---|---|
| IMP-01 Clean offline rerun and source/hash reconciliation | G00 partial | Build/QA | All approved fixture commands, actual exits, exact hashes; resolve inconsistencies |
| IMP-02 Dependency and provenance locks | IMP-01 | Systems/security | Approved OS, runtime, OCI and package hashes, SBOM/license/advisory review |
| IMP-03 Disposable network and egress | IMP-01, IMP-02 | Network/security | G01 transport-only scopes, dual-stack and DNS allow/deny, independent management recovery |
| IMP-04 Compose and K3s smoke profiles | IMP-02, IMP-03 | Platform/QA | Actual isolated startup, SQL, network policy and job results |
| IMP-05 Identity and grant authority | IMP-02, IMP-03 | Identity/security | G05 actual issuer/authority credentials, grants, revocation and audit |
| IMP-06 Durable job/worker protocol | IMP-04, IMP-05 | Backend/QA | Canonical UUID, concurrent transactions, recoverable outbox, approval consumption, recovery incarnation, N12 actual worker revocation/fencing |
| IMP-07 Artifact service and restore | IMP-05, IMP-06 | Storage/QA | Scoped immutable objects, real backup restore, former-writer fencing |
| IMP-08 MCP and model runtime | IMP-06, IMP-07 | ML/backend | Versioned protocol, authorized tools and fixed-quality synthetic job |
| IMP-09 Integrated site-local cluster | IMP-04, IMP-05, IMP-08 | Platform/QA | End-to-end result, actual RBAC, device and storage policy, integrated N03–N05 and assigned access retests |
| IMP-10 Performance and recovery | IMP-09 | Performance/security | Repeated comparable tests, RPO/RTO, interruption/admission and revocation retests, independent evidence |
| IMP-11 Edition and deployment review | Applicable evidence gates | Independent reviewers and release authority | Separate editorial approval and explicit deployment approval |

All items remain open; IMP-01 is the next executable pass. Resolve editorial findings in parallel where feasible. No formal release or live pilot without explicit authorization.

IMP-01 status: PARTIAL, [regression evidence](../validation/imp-01-regression.md). Eleven programs passed with exact baseline source hashes. Complete clean-checkout/preflight and independent environment review before accepting G00.

IMP-01b: [tree-backed preflight](../validation/imp-01b-preflight.md) passed within declared limits; G00 remains PARTIAL. IMP-02 [acquisition preparation](dependency-acquisition.md) started, no lock approval or dependency installation. Independent verification remains required.

GUIDE-03 sequencing correction: [network](../validation/network-acceptance.md) and [access](../validation/access-control-acceptance.md) case scopes now map to the existing gate graph. No gate state or dependency edge changed.
