# Operational management register

Status: PROPOSED. No deployed service, assigned person or scheduled operation is implied. Review intervals below are design defaults requiring approval. Actual records belong in an access-controlled administrative system, not this public guide.

| Activity | Proposed cadence or trigger | Owner role | Evidence |
|---|---|---|---|
| Access reviews | Ordinary every 90 days; privileged every 30 days; role change or incident | Access administrator and independent reviewer | Grant register, expiry, revocation tests |
| Dependency and model review | Before change; weekly advisory triage | Platform and security leads | Exact locks, licenses, advisory disposition |
| Capacity and service objectives | Daily review after deployment; alerts when approved thresholds breach | Platform operator | Queue age, error and resource evidence |
| Backup verification | Each backup and scheduled restore drill; proposed quarterly drill | Backup owner and independent tester | Manifest, recovery cut, RPO/RTO and restore outcome |
| Credential rotation and expiry | Issuer-specific before expiry, compromise or role change | Identity owner | Rotation, rejection and propagation evidence |
| Change and incident review | Each approved change or incident | Change owner and independent reviewer | Scope, authorization, rollback, post-event review |
| Documentation and source review | Before edition release or material upstream change | Editor and research reviewer | Claim crosswalk, source status, rendering and link checks |

Use [access management](../security/README.md) for all grant lifecycle changes. Do not create standing privileged AI agent accounts. Protect operational metrics and audit logs against unauthorized modification; never capture secret values. Record owner, due date, observed outcome, evidence reference and exception expiry. Review retention and data minimization before collecting logs. No schedules or automation created by this document.

## Change and incident records

For each change, record ID, owner, baseline and proposed revisions, affected scopes, dependencies, risk, verified backup, test evidence, rollback plan, approval and execution outcome. For each incident, record detection, containment, affected identities/resources, evidence location, revocation/fencing, recovery cut, uncertainty, independent closure and corrective tasks. Keep credentials and sensitive identifiers restricted.

[Release and acceptance](../validation/release-acceptance.md) | [Recovery](../examples/recovery/README.md) | [Build readiness](../planning/build-readiness.json).
