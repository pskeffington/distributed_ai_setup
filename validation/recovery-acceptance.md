# Multi-site and recovery acceptance

| Gate | Requirement | Status |
|---|---|---|
| MS01 | Sequential partition, expiry and stale-fence transitions | PASS, finite fixture |
| MS02 | Missing recovery prerequisites and reused incarnation denied | PASS, finite fixture |
| MS03 | Restored admission closed; revoked worker and old attempt denied | PASS, finite fixture |
| MS04 | Approved independent site and backup fault domains, versions and addressing | NOT RUN |
| MS05 | Actual bidirectional path interruption, asymmetric loss, dual-stack/DNS egress | NOT RUN |
| MS06 | Concurrent claims, renewal, lost ACK and real durable outbox recovery | NOT RUN |
| MS07 | Real former-writer fencing and verified independent recovery incarnation | NOT RUN |
| MS08 | Verified DB/cluster restore, artifact references and current revocations | NOT RUN |
| MS09 | Reconcile lost acknowledged transactions and ambiguous effects | NOT RUN |
| MS10 | Measure RPO/RTO, restore admission, failback and independent review | NOT RUN |

[Evidence](evidence/recovery-fixture.json). The fixture cannot prove concurrent safety, actual fencing, availability or disaster recovery. No live pilot approved.
