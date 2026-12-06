# Offline worker protocol fixture

Prerequisites: Python 3.10+ with TLS 1.3 support, OpenSSL CLI supporting req -addext, and a platform with socketpair support. Linux and macOS are intended test targets, but only the reported Linux execution has been observed. No Docker, broker, database, network listener, AI model or pip dependency.

From the repository root:

```sh
python3 examples/worker/worker_fixture.py
```

The program creates short-lived disposable certificates in a temporary directory, uses actual TLS 1.3 over a socket pair, checks an enrolled certificate fingerprint and validates a bounded notification and simple capability predicate. Temporary credentials are removed on test cleanup. It does not deploy a CA or expose a port. The capability predicate accepts prevalidated fixtures, not untrusted telemetry. The fingerprint registry is intentionally minimal, not a production certificate lifecycle system.

[Recorded test transcript](../../validation/evidence/worker-fixture.txt) reports seven passing cases in Python 3.13.5 / OpenSSL 3.5.5. The exact source SHA-256 is 39e20b654347f6892e1b8a039aecc5c57f5316793ca1d112ac38deac9eff1e69. Re-run on each intended target before acceptance. The fixture tests revocation between connections, not an already established session. No general PKI, database, transport service or accelerator acceptance is implied.

See [protocol](protocol.md) and [acceptance](../../validation/worker-acceptance.md).
