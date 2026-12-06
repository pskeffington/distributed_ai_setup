# Worker protocol v1 — Proposed contract

Not an implemented REST or broker service. TLS authentication precedes every operation. A server-side principal registry determines worker and tenant scope. All identifiers are opaque, lowercase UUID text, unless otherwise specified. Version and generation are decimal strings; generations/fences range from 1 to 9223372036854775807. Notifications are ASCII JSON <=512 bytes, with exactly three keys and no duplicates. Example:

```json
{"version":"1","job_id":"00000000-0000-4000-8000-000000000001","generation":"1"}
```

Notification parsing is implemented in the offline fixture. Other fields below are conceptual API contracts, not tested JSON schemas or an OpenAPI service.

| Operation | Request | Authority response / gate |
|---|---|---|
| Enroll (admin only) | Certificate identity, approved scope and capability profile | Registered worker identity; default deny |
| Heartbeat | Profile revision, free bytes/slots, active attempts | Server receipt time; reject unauthorized profile changes |
| Claim | job_id, generation | Atomic current-generation check, identity/scope, capability and reservation; fence and lease expiry or explicit disposition |
| Renew | job_id, generation, fence | Current owner, running state and unexpired lease; bounded renewal |
| Fetch input | job_id, generation, fence, artifact_id | Scoped, short-lived access to exact immutable bytes |
| Stage result | job_id, generation, fence, bounded bytes and SHA-256 | Server verifies scope and digest; returns staged object ID |
| Commit | job_id, generation, fence, artifact_id, SHA-256 | Current owner and fence; durable terminal decision; no client assertion of success |
| Status | job_id | Authorized state and disposition, no other-tenant data |
| Cancel (authorized submitter/admin) | job_id | Serialized terminal decision; no promise of undoing effects |

No request may carry a shell command, arbitrary destination URL, credential, SQL or local filesystem path. Use bounded timeouts and input/output sizes, strict schemas and replay-safe transitions. Check authorization again at the actual commit boundary. Use TLS client certificate validation and an application identity registry; CA trust is not enrollment. On enrollment revocation, stop new admissions and claims, invalidate active scopes and prevent unauthorized commits according to an explicitly tested revocation bound.

Claim outcomes: acquired; stale generation; terminal; busy; denied; incompatible; unavailable. Return no sensitive state to unauthorized identities. Busy/unavailable must not acknowledge away the last recoverable notification. A worker uses a durable decision or an explicit reconciled disposition before acknowledging. Never retry a non-idempotent external effect automatically. Fence and attempt values are distinct from broker sequence numbers.

## Integration gates

1. Implement authentication and server-side authorization, schema validation and bounded transport.
2. Provision restricted TLS broker subjects, durable consumers and publisher identities. Verify permitted reply/ack subjects for selected NATS client/version.
3. Implement transactional outbox publisher leases, retries and reconciliation; avoid holding DB locks across broker calls.
4. Implement generation-aware claim, renewal, cancellation and artifact verification, with atomic reservations and recovery.
5. Test concurrent claims, publisher crash windows, expired generations, revoked sessions, duplicate commit, clock changes, broker/database failure and backup/restore.
6. Pin worker binaries/images and model versions, then execute a bounded synthetic job across each approved profile.

The fixture exercises only TLS verification, enrollment decision, notification structure and simple eligibility logic. It has no network listener, database or broker dependency.
