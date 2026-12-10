# Worker acceptance — DAI-03.03

| ID | Case | Evidence/status |
|---|---|---|
| W01 | Valid enrolled certificate | PASS — offline fixture |
| W02 | Valid issuer but unregistered identity | PASS — offline fixture |
| W03 | Missing client certificate | PASS — offline fixture |
| W04 | Wrong server hostname | PASS — offline fixture |
| W05 | Removed enrollment on new connection | PASS — offline fixture |
| W06 | Valid and malformed notification, duplicate/unknown keys, invalid generation/size | PASS — offline fixture |
| W07 | Approved/fresh/capable worker and ineligible variants | PASS — offline fixture |
| W08 | TLS endpoint with untrusted issuer, expired certificate, rotation and established-session revocation | NOT RUN |
| W09 | Cross-tenant, wrong owner, stale generation and stale fence against real DB | NOT RUN |
| W10 | Authenticated NATS publish/pull/ack, subject isolation, retention and duplicate delivery | NOT RUN |
| W11 | Lease renewal, cancellation, concurrent reservation, publisher failure and reconciliation | NOT RUN |
| W12 | Immutable artifact scope/digest and oversized or unsupported workload denial | NOT RUN |
| W13 | Linux amd64/arm64 and native macOS fixture reruns; runtime/backend correctness | NOT RUN (separate targets) |
| W14 | Same bounded synthetic job on distinct approved workers; durable result and recovery | NOT RUN |
| W15 | Model fixture, measured memory/throughput/latency and declared numeric tolerance | NOT RUN |

Evidence for W01–07: [actual transcript](evidence/worker-fixture.txt). Test script hash recorded. The fixture does not assert comprehensive TLS security or server authorization. Tests W08–15 require a complete implementation, approved releases and controlled environments. Do not promote design to field verification on the basis of these tests.

## Required network revocation integration

N12 is not a prerequisite of G01. At G05 verify actual issuer/authority revocation and session denial. At G06 use a valid enrolled worker and known successful job claim as a positive control. Revoke the worker, attempt reconnect and a new authorized-scope claim, and attempt renewal/commit of an existing assignment. Record actual denial/fencing, audit, and elapsed revocation time against the predeclared bound (W08/W09/W11; AC11). At G11 repeat during applicable partitions and stale-state conditions. Never reuse a revoked identity as the positive control. Preserve evidence of the known valid path using a separate authorized identity. See [network acceptance](network-acceptance.md) and [access-control acceptance](access-control-acceptance.md). All live results remain NOT RUN.
