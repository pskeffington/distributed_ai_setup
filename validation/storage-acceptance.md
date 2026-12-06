# Storage acceptance — DAI-05.02

| ID | Case | Status |
|---|---|---|
| ST-01 | Known SHA-256 digest | PASS — filesystem fixture |
| ST-02 | Exclusive file creation and intact existing bytes | PASS — filesystem fixture |
| ST-03 | Restore verified backup to new directory after source corruption; refuse existing destination | PASS — filesystem fixture |
| ST-04 | Reject corrupt backup before creating target | PASS — filesystem fixture |
| ST-05 | Reject missing and extra artifact | PASS — filesystem fixture |
| ST-06 | Reject modified manifest relative to trusted digest | PASS — filesystem fixture |
| ST-07 | Reject invalid key and static symbolic link | PASS — filesystem fixture |
| ST-08 | Approved backend/SDK, encryption, scopes and cross-tenant denial | NOT RUN |
| ST-09 | Concurrent conditional creation, streaming bounds and stale attempts | NOT RUN |
| ST-10 | Crash during object publish/ledger commit and reconciliation | NOT RUN |
| ST-11 | Retention/GC, legal hold and backup-reference races | NOT RUN |
| ST-12 | Docker volumes, approved CSI snapshot and new PVC restore | NOT RUN |
| ST-13 | PostgreSQL base backup/WAL/PITR, broker reconciliation and all artifact references | NOT RUN |
| ST-14 | Independent failure-domain restore, measured RPO/RTO and recovery approval | NOT RUN |

[Actual test transcript](evidence/storage-fixture.txt). Tests ST-01–07 establish only the stated fixture behavior. ST-08–14 require approved disposable integration environments and independent review. No production-ready storage or formal durability guarantee.
