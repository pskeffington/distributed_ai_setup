# DAI-05.02 — Storage, integrity and provenance crosswalk

Reviewed 2026-12-06. Ten official HTML standards/guidance and implementation references; no new research papers or original PDF-page verification. FIPS record is publication-level, not an algorithm equation audit. Rolling documentation must be reconciled against installed releases.

| ID | Source | URL | Locator | Claim boundary |
|---|---|---|---|---|
| STD-006 | NIST FIPS 180-4 (2015), Secure Hash Standard | https://csrc.nist.gov/pubs/fips/180-4/upd1/final | Publication record and abstract; DOI 10.6028/NIST.FIPS.180-4 | Digest detects changes relative to trusted reference; revision planning note; not proof of origin or FIPS module validation |
| STD-007 | W3C PROV-DM (2013), The PROV Data Model | https://www.w3.org/TR/prov-dm/ | Entity, activity, agent; generation and usage definitions | Conceptual lineage mapping; no claim of formal PROV conformance |
| DOC-062 | Kubernetes persistent volumes | https://kubernetes.io/docs/concepts/storage/persistent-volumes/ | Reclaiming; Retain | PV/PVC lifecycle; retention is not a backup; rolling documentation |
| DOC-063 | Kubernetes volume snapshots | https://kubernetes.io/docs/concepts/storage/volume-snapshots/ | CSI prerequisites; provisioning volumes from snapshots | Requires compatible CSI driver and snapshot components; no application consistency guarantee |
| DOC-064 | PostgreSQL 18 continuous archiving and PITR | https://www.postgresql.org/docs/18/continuous-archiving.html | §25.3; base backup, WAL, timelines and caveats | Base backup plus continuous WAL; configuration and keys separately recovered |
| DOC-065 | PostgreSQL 18 pg_verifybackup | https://www.postgresql.org/docs/18/app-pgverifybackup.html | Description; WAL verification | Manifest checks do not replace a test restore; WAL verification version-specific |
| DOC-066 | Amazon S3 conditional writes | https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html | If-None-Match; conditional-write behavior | Create-if-absent conditional on current version; not unconditional immutability, compatible backends must be tested |
| DOC-067 | Amazon S3 upload integrity | https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity-upload.html | Full-object and composite checksum types; ETag | Multipart checksum and ETag not necessarily full-object SHA-256 |
| DOC-068 | Docker Engine volumes | https://docs.docker.com/engine/storage/volumes/ | Back up, restore, or migrate data volumes | Volume copy procedure; application-consistent snapshot/backup remains separate |
| DOC-069 | Docker Desktop Volumes view | https://docs.docker.com/desktop/use-desktop/volumes/ | Volumes view documentation | Upstream UI reference; installed version and actual captures pending |

| Claim | Section | Sources | Classification |
|---|---|---|---|
| ST-C01 | 13 §13.1 | STD-006,DOC-066–067 | Digest and conditional creation; service-specific semantics |
| ST-C02 | 13 §13.2 | STD-007,LIT-010 | Conceptual provenance and ordering; guide-derived schema |
| ST-C03 | 13 §13.3 | NONE | Proposed scoped staging and fenced commitment |
| ST-C04 | 13 §13.4 | DOC-062–063,068 | Volume lifecycle and snapshot limitations |
| ST-C05 | 13 §13.5 | DOC-064–065 | PostgreSQL backup/PITR and restore tests |
| ST-C06 | 13 §13.6 | NONE | Guide-derived storage budget and recovery gates |
| ST-C07 | 13 §13.7 | DOC-069,NONE | Setup UI and original filesystem fixture |

No object-store, database, Docker or CSI implementation was executed. No source establishes the complete proposed storage system. Independently review exact release, license, advisories, backend behavior and security before deployment.
