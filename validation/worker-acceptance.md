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
