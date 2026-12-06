# Storage integrity fixture and deployment preparation

From repository root:

```sh
python3 examples/storage/storage_fixture.py
```

Actual execution used Python 3.13.5 in disposable temporary directories. The fixture needs no third-party dependencies or network. [Observed transcript](../../validation/evidence/storage-fixture.txt). It tests small, trusted synthetic manifests and exclusive file creation; not a hardened storage implementation. No concurrent or adversarial filesystem access, crash durability or authenticated service is tested.

## Build sequence

1. Select exact approved object backend, client SDK, database, storage driver and backup tool releases. Resolve image/package hashes, architecture, license, advisory status, encryption and recovery policy. Avoid floating tags and privileged mounts.
2. Start with an isolated synthetic Compose service after prior acceptance. Inspect named volumes and ownership using the approved engine/context and Docker Desktop Volumes view if available. Never export a live database volume as a consistent backup without application-specific coordination.
3. Implement tenant-scoped artifact staging, server-computed digests, conditional creation and ledger commitment. Verify actual backend conflict semantics, retention, versioning and scope. Use synthetic bytes only.
4. Select a compatible Kubernetes StorageClass and CSI snapshot profile before deploying PVCs. Use the authorized context and inspect storage objects with read-only commands: `kubectl get storageclass`, `kubectl get pv`, `kubectl -n <fixture-namespace> get pvc`. Verify context first; do not delete a claim to test retention against existing data.
5. Use PostgreSQL 18 documentation for an approved base-backup/WAL/PITR drill. Verify the backup using matching tooling, restore into an isolated new instance and verify ledger/object consistency. Keep credentials out of command transcripts. No executable production backup command is supplied.
6. Capture actual volume, storage policy, artifact integrity, failed validation and restored readiness screens as specified in the [walkthrough](../../walkthrough/README.md). Record source and backup identity, elapsed recovery time, recoverable cut and reviewed acceptance.

[Storage acceptance](../../validation/storage-acceptance.md). No container or distributed backend is started by the fixture.
