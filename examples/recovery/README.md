# Multi-site recovery preparation

Run the finite scenario from repository root:

```sh
node examples/recovery/recovery-fixture.mjs
```

The same function ran in a JavaScript evaluation environment; Node CLI execution not recorded. 26 checks passed. [Evidence](../../validation/evidence/recovery-fixture.json). The script models trusted external gates rather than implementing a distributed recovery authority.

## Disposable rehearsal

- Select two isolated synthetic site networks and a separate backup domain, approved versions, nonoverlapping addressing, independent console and bounded test window. No live infrastructure testing without authorization.
- Establish the single-authority job profile after network, worker, access and storage integration acceptance. Record a known synthetic committed job and an in-flight attempt.
- Interrupt one approved test path using the disposable environment's reviewed controls; check denied claims/renewals/commits, egress controls and unaffected local paths. Restore connectivity and check stale fence denial.
- Separately rehearse loss of authority. Preserve a verified backup and source; verify exclusive fencing before isolated restoration. Record recovery cut, grant history and new incarnation. Reconcile uncertain operations before admission.
- Use exact selected PostgreSQL/K3s recovery instructions from the [crosswalk](../../literature/recovery-crosswalk.md). No production failover commands supplied. Do not reset an existing cluster or copy tokens into Git.
- Capture actual approved Docker/Kubernetes resource states before disruption, after isolation and after verified recovery; redact secrets and infrastructure identifiers. Review [acceptance](../../validation/recovery-acceptance.md) and [visual walkthrough](../../walkthrough/README.md).

All real rehearsal steps remain unrun.
