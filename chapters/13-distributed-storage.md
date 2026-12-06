# 13. Distributed storage and data provenance

Status: DESIGN / partial filesystem evidence, DAI-05.02. [Source crosswalk](../literature/storage-crosswalk.md). The artifact service mediates authorized access to inputs, outputs, model checkpoints and evidence. A separate transactional ledger owns job state. Do not grant general archive access to every worker.

## 13.1 Immutable artifacts and integrity

Assign an opaque artifact ID, tenant, object version, full-byte SHA-256, exact byte count, content type, retention class and provenance reference. For byte sequence x, the guide records d=SHA256(x) using the secure-hash standard (STD-006). Recompute on ingest and before trusted consumption; compare with a reference obtained through an independently protected manifest. Digest equality does not authenticate the producer or authorize access. An attacker who can replace both data and trusted metadata can defeat an unprotected comparison.

Use a conditional create-if-absent operation for immutable object publication. On conflict retrieve the authorized existing version and verify bytes before treating it as a duplicate. AWS S3 documents If-None-Match semantics for the current version, including delete-marker and concurrency caveats (DOC-066). This does not make an object undeletable. Backend retention, versioning, permission separation and conditional-write support must be verified independently. S3-compatible products are not assumed to share every AWS behavior. Do not equate multipart ETag or composite checksum with whole-object SHA-256 (DOC-067). Maintain the guide's independent full-byte digest, even if the backend uses another integrity checksum.

For confidential artifacts, use tenant-scoped opaque keys and encryption/access control. Do not expose global digest-based existence probes or cross-tenant deduplication; content identifiers can disclose equality or predictable data. Never accept client filesystem paths or arbitrary URLs.

## 13.2 Provenance contract

W3C PROV-DM (STD-007) distinguishes entities, activities and agents, including generation and usage. Map these concepts into an original reference ledger, not a claim of formal PROV serialization conformance.

| Record | Required fields |
|---|---|
| Entity | artifact ID, tenant, version, digest, bytes, type, license/retention, immutable storage locator |
| Activity | job ID, attempt, generation, fence, operation and code/model/runtime identities, input/output entity references, configuration digest |
| Agent | verified principal, approved worker capability and service identity |
| Event | authoritative state transition, UTC audit time, causal references, sequence/version and outcome |

Record dataset and model origin, tokenizer and preprocessing, code commit, dependency lock, seeds and training/evaluation split where relevant. Keep sensitive lineage metadata under the same access policy as the underlying records. Logical order is not wall-clock proof (Chapter 3). Digests and audit events require protected storage, independent verification and retention controls. Never infer provenance solely from matching filenames.

## 13.3 Scoped staging and durable commitment

Workers receive a short-lived capability scoped to a specific authorized artifact, job, generation, current attempt, byte limit and permitted operation. Avoid direct archive mounts or broad storage credentials. Recheck authorization at the gateway and commit boundary. A presigned URL is bearer-like access until expiry unless backend policy revokes it; prefer mediated access when immediate revocation is required. Do not place these URLs or credentials in broker messages or screenshots.

Write to isolated staging, enforce streaming byte bounds, validate exact format, recompute digest and verify source/tenant. Publish an immutable storage version before committing its reference in the authoritative job ledger. Serialize the terminal transition with generation, owner and fence verification. Object store and database do not share an atomic transaction: a crash may leave an unreferenced object; never declare job success before the durable ledger transition. A reconciler retains and quarantines unreferenced staging, then deletes only after policy-approved grace periods, reference checks and independent authorization. Test races with active upload, commit, restore and retention holds. A stale worker must not overwrite committed output or gain a new artifact scope. [Figure 24](../diagrams/24.md).

## 13.4 Storage placement and container persistence

| Storage class | Reference purpose | Design boundary |
|---|---|---|
| Ephemeral workspace | Temporary derived compute data | Bounded and disposable |
| Persistent volume | Database/broker state | Application-consistent backup, not just volume copy |
| Artifact object storage | Immutable inputs and results | Scoped API, object version and trusted digest |
| Independent backup domain | Recoverable manifest, objects, DB and configuration | Separate credentials, retention and failure domain |

Docker named volumes retain state beyond container lifecycle, but a tar copy of an actively changing database is not a database-consistent backup. Kubernetes PV/PVC reclaim policy Retain preserves underlying storage subject to implementation (DOC-062); it is not a recovery guarantee. VolumeSnapshot requires a compatible CSI driver and snapshot controllers/CRDs (DOC-063). Snapshot readiness does not establish database consistency or an independent fault domain. The Chapter 6 reference deliberately disabled local-storage; do not apply a generic PVC until an approved provisioner, access modes, topology, capacity, encryption, reclaim and snapshot policy are verified.

Prefer data locality: schedule computation near approved data and cache only authorized immutable versions. Consider cross-site independent work before replicating sensitive datasets. Measure actual bytes, latency and capacity. Do not assume a shared filesystem makes independent writes safe.

## 13.5 Backup and recovery

PostgreSQL 18 PITR uses a compatible base backup and complete required WAL sequence (DOC-064). Logical dumps are a separate recovery mechanism; they are not base backups for WAL replay. Verify manifest and backup contents with the appropriate pg_verifybackup version, then restore and check the recovered database (DOC-065). Do not treat checksum verification as successful restore. Back up configuration, credential recovery material, artifact versions and provenance separately and protect them.

Define an application-consistent recovery cut: pause admissions or use a separately verified consistent checkpoint, record the authoritative ledger point/timeline and all referenced immutable object versions, preserve required WAL and broker reconciliation data, verify backup completeness, protect the manifest in an independent administrative domain. Resume only after the backup method's consistency conditions hold. Do not claim a distributed snapshot is atomic without evidence.

Restore into a new isolated environment, never overwrite the only surviving source. Validate database recovery, all committed artifact references, expected counts and digests, tenant policy, job state, and model/runtime identities. Fence old workers and recreate or reconcile broker delivery from durable ledger state; prevent duplicate external effects. Do not reopen admissions until reviewed acceptance.

## 13.6 Capacity and recovery objectives

For a retained logical dataset S bytes, r complete online copies, b complete independent backup copies, and overhead O bytes, a simple full-copy scenario requires C=(r+b)S+O bytes, before compression, version accumulation, erasure coding, incremental backups or temporary restores. Example: 500 GiB, two online and one backup copy, overhead 100 GiB gives 1600 GiB. This is capacity arithmetic, not a durability probability or replication recommendation. At 100 MiB/s sustained payload throughput, copying 500 GiB takes at least 5120 seconds under the idealized transfer-only assumption. Measure transfer, replay, verification and restart separately.

RPO is the tolerated data-loss interval; measure achieved recoverable cut relative to failure time. RTO is the tolerated restoration interval; measure from the declared disruption/start boundary through verified service readiness. Set targets from workload requirements and demonstrate them through independent restore drills. Replication alone does not protect against propagated deletion or corruption.

## 13.7 Build and validation

Run the [filesystem integrity fixture](../examples/storage/README.md) before storage integration. Seven actual Python tests verify a known digest, exclusive file creation, manifest mismatch, same-length corruption, missing/extra files, static symlink and invalid-key denial, and restoration to a new directory. The fixture assumes private, trusted, quiescent directories and small synthetic bytes. It does not implement a secure multi-user service, streaming, crash-atomic writes, fsync durability, protection from races, authentication or a real backup system.

See the [storage acceptance protocol](../validation/storage-acceptance.md) and [visual walkthrough](../walkthrough/README.md). Actual backend, database PITR, CSI, network, access policy and failure-domain tests remain open.

**Related figures:** [Figure 10](../diagrams/10.md)

---

[Previous: 12](./12-mcp-agents.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 14](./14-zero-trust-access.md)
