# Job and messaging acceptance — DAI-03.02

All runtime cases NOT RUN. Database, broker and Docker were unavailable in the authoring environment. The SQL fixture is sequential and does not prove concurrency. Use disposable synthetic data and a separately approved isolated integration profile for broker/worker tests. Do not expose the smoke-lab broker to other endpoints.

| ID | Test | Required evidence |
|---|---|---|
| J01 | Verify OCI digests, versions, architecture and advisories | Exact approved identities, no floating tags |
| J02 | Compose validation and startup | Expected service states, no published ports, separate internal networks |
| J03 | Apply schema and run rollback fixture | Notice, zero exit, no residual fixture jobs |
| J04 | Concurrent equal-key admission and unequal-digest replay | One job/outbox generation, conflict rejected |
| J05 | Concurrent claim and stale fence after expiry | One active attempt, stale commit rejected |
| J06 | Crash publisher before/after PubAck | Recoverable outbox claim; duplicate safe |
| J07 | Lose delivery past dedupe/retention window | Reconciliation generates recoverable notification |
| J08 | Crash worker after commit before acknowledgment | Same terminal record; redelivery reconciled |
| J09 | Expire final attempt and race cancellation/commit | Bounded attempts, single terminal decision |
| J10 | Broker/database partition, clock jump, identity revocation | No unauthorized commit; explicit recovery |
| J11 | Restart and restore volumes separately | Durable records preserved or documented failure |
| J12 | Invalid artifact/tenant and external effect ambiguity | Deny or reconcile, never blind retry |

J04–J12 need a full dispatcher, publisher, auth, worker, artifact and reconciliation implementation. Renew/cancel, broker provisioning, concurrent transactions and security grants are not supplied by the SQL smoke example. Capture failures and command exit codes. Independent review and integration execution are mandatory before acceptance.
