# Access control management — canonical reference

Status: DESIGNED. Policy owner: designated security owner. Operational roles are proposed, not assigned to actual persons. [Chapter 14](../chapters/14-zero-trust-access.md) explains the architecture. [Access policy catalog](access-policy.json) is the versioned permission ceiling; real identity bindings and secrets belong in a restricted administrative system, never this public repository.

## Administrative lifecycle

| Step | Responsible role | Required record and gate |
|---|---|---|
| 1. Request | Requester / service owner | Principal ID, identity type, tenant, exact role, resources/actions, business purpose, requested duration |
| 2. Review | Access admin | Verify enrollment, least privilege, conflicting roles, data owner consent and expiration |
| 3. Approve | Independent security reviewer | Approver distinct from proposer and target; reject self-grants; bind exact request revision |
| 4. Provision | Grant authority / authorized operator | Activate exact reviewed binding, issue scoped credentials, map to service controls, record change |
| 5. Validate | Independent tester | Positive/negative checks, audit event, policy version and effective scope |
| 6. Review | Grant owner and reviewer | Reconfirm necessity before expiry and on role change; revoke unused or obsolete grants |
| 7. Revoke | Access admin / emergency authorized responder | Disable grant and identity where necessary, invalidate approvals and assignments, close sessions, fence jobs, verify propagation |

Initial policy defaults proposed for review: ordinary access review every 90 days, privileged access review every 30 days, temporary elevation no longer than one approved maintenance window, workload credential lifetimes chosen per issuer and measured revocation requirements. These are design choices, not verified deployed configuration. No indefinite temporary grants. Deny when the effective policy cannot be verified.

## Grant register schema

Use [grant-register-template.csv](grant-register-template.csv) in an access-controlled system. One row per grant with immutable grant ID, principal, kind, tenant, role, exact resource scope, purpose, requester, independent approver, policy version, issue/start/expiry/review times, state and evidence reference. States REQUESTED, APPROVED, ACTIVE, SUSPENDED, REVOKED, EXPIRED, DENIED. Changes append a history event; do not overwrite evidence. Never store private keys, passwords, tokens, presigned URLs or real principal data in this guide.

## Policy change control

Propose a versioned policy diff, run offline and actual layer-specific positive and negative tests, review by an independent security reviewer, stage on disposable infrastructure, verify effective permissions and audit, then obtain deployment authorization. Production policy source must be authenticated and protected from arbitrary agent writes. Rollback to the last reviewed safe revision only; never resurrect revoked identities or grant state. Preserve an independent recovery path. If enforcement drifts, freeze affected admissions and reconcile actual permissions before resuming.

## Emergency access

Use a separate human break-glass identity with strong authentication and independent secure custody. Require explicit incident justification, bounded activation, monitoring and independent post-event review. It is for recovery of the management plane, not ordinary application or model access. Revoke the emergency session and rotate exposed credentials after use. Test recovery without weakening network egress or tenant separation.

## Integration mapping and records

Each grant must map to effective network/overlay rules (if needed), identity issuer claims, Kubernetes bindings (if needed), MCP scopes, dispatcher resource predicates, broker subjects and storage capability. Mark nonapplicable layers explicitly. Review actual effective access, not only the configured policy. Record policy version and evidence for revocation on existing sessions and during control-plane outages. The fixture's boolean attributes stand in for those independent checks; they are not trustworthy request fields.
