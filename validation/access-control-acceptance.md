# Access control acceptance — DAI-05.03

Offline test results: [policy fixture evidence](evidence/access-policy.json). 27 finite checks passed; no actual system enforcement.

| Gate | Evidence required | Status |
|---|---|---|
| AC01 | Role, kind, identity/grant expiry/revocation, version and scope predicate | PASS offline |
| AC02 | Own/tenant, assignment and lease/fence predicate | PASS offline |
| AC03 | Approval and separation predicate, fail-closed network/policy/audit flags | PASS offline |
| AC04 | Human MFA, workload attestation, token audience and expiry | NOT RUN |
| AC05 | Grant request/approve/provision, immutable history and concurrent self-grant denial | NOT RUN |
| AC06 | UniFi/overlay, IPv4/IPv6, same-VLAN and DNS enforcement | NOT RUN |
| AC07 | Actual Kubernetes effective RBAC and escalation tests | NOT RUN |
| AC08 | MCP/dispatcher and tenant object authorization, atomic approval consumption | NOT RUN |
| AC09 | NATS subjects, account boundaries, reply/ack and control API | NOT RUN |
| AC10 | Storage/database roles, direct-access denial and audit separation | NOT RUN |
| AC11 | Revocation on active sessions, partitions, stale cache and outstanding attempts | NOT RUN |
| AC12 | Break-glass recovery, safe rollback and independent reviewer acceptance | NOT RUN |

Never substitute synthetic flags for independent runtime evidence. Test with disposable identities and controlled resources; retain sanitized evidence and deny-path results.
