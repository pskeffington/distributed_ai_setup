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

## Stage allocation

The [readiness register](../planning/build-readiness.json) separates actual identity/grant-authority acceptance at G05 from later service and integrated controls. Preserve the original AC01–AC12 requirements and offline evidence classifications. No offline predicate closes a live enforcement check.

| Case | Mandatory stage and scope |
|---|---|
| AC01 | G05: Reproduce role, identity, grant, expiry, revocation and scope predicates; verify authority implementation. |
| AC02 | G05: Reproduce own/tenant and assignment predicates. / G06: Verify actual assignment and lease/fence enforcement. |
| AC03 | G05: Reproduce approval/separation and fail-closed predicates; verify authority behavior. / G10: Repeat at integrated boundaries. |
| AC04 | G05: Actual issuer MFA, workload attestation, token audience and expiry. |
| AC05 | G05: Actual grant request, independent approval, provisioning, immutable history and concurrent self-grant denial. |
| AC06 | G01: Actual underlay/selected overlay, dual-stack, same-VLAN and DNS controls. / G10: Repeat at actual integrated workload endpoints. |
| AC07 | G10: Actual effective Kubernetes RBAC and escalation tests. |
| AC08 | G06: Actual dispatcher and tenant authorization, approval consumption. / G08: Actual MCP tools, tenant/object authorization and exact approval consumption. / G10: Integrated end-to-end enforcement. |
| AC09 | G06: Actual NATS subject/account/reply/ack/control isolation. |
| AC10 | G06: Actual job-ledger roles and direct-access denial. / G07: Actual storage roles, direct-access denial and audit separation. / G10: Repeat in actual integrated deployment. |
| AC11 | G05: Issuer-level active-session revocation and fail-closed stale identity/cache. / G06: Actual worker revocation and outstanding attempt fencing. / G11: Repeat revocation, partitions, stale cache and outstanding attempts. |
| AC12 | G05: Actual break-glass identity and bounded activation; reviewed safe authority rollback. / G11: Actual integrated break-glass recovery and safe rollback. / G12: Independent acceptance and authorization. |

Each case/gate pair requires distinct runtime evidence where applicable. Follow [network acceptance timing](network-acceptance.md) for N12 and optional-feature applicability. G05 cannot depend on a not-yet-built service, but it must pass its actual authority controls; later service checks remain mandatory. An issuer-side revocation alone does not establish denial of an outstanding job attempt. G12 requires independent review of every applicable scope.
