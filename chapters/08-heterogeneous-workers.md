# 8. Heterogeneous compute workers

Status: DESIGN / PARTIAL LAB EVIDENCE — DAI-03.03. [Source crosswalk](../literature/worker-crosswalk.md). This chapter defines an application protocol independent of physical host or container placement. Seven offline fixture tests passed; network services, broker integration, deployment and AI benchmarks remain untested.

## 8.1 Execution profiles

| Profile | Candidate runtime | Boundary |
|---|---|---|
| macOS arm64 native | MLX or llama.cpp Metal | Verify actual Apple silicon, OS/runtime support, unified-memory budget and model compatibility |
| macOS x86_64 native | Compatible CPU backend | Do not assume Apple silicon or Metal acceleration |
| Linux amd64/arm64 CPU | Compatible native binary or OCI image | Verify instruction set, architecture, model and resource limits |
| Linux GPU | Compatible accelerator runtime | Verify device, driver, kernel, container integration and model support |
| ARM edge | Bounded CPU workloads | Benchmark memory, thermal and power limits before accepting larger jobs |

MLX is designed for Apple silicon unified memory (DOC-040); that is not shared memory across hosts. llama.cpp supports multiple build backends (DOC-041). These are candidate implementations, not endorsements or version pins. Native macOS and ARM workers may use the same job protocol as a containerized Linux worker without joining a Kubernetes cluster. Select exact OS/runtime/model revisions, hashes, licenses and tested backend before enrollment.

## 8.2 Capability registry and admission

Maintain an authenticated worker identity and server-approved capability profile separate from worker-reported telemetry. Register OS, architecture, supported operations, runtime and model digests, accelerator type, concurrency limit, measured resource budget and permitted job/data scope. Heartbeats report observed free capacity and active attempts; authority timestamps determine freshness. A worker may not expand its own enrolled capabilities. Reports are hints, not trusted proof of free memory or correctness.

Filter eligible workers by enrollment, fresh report, allowed scope, operation, exact runtime/model identity, available slots and reserved capacity. For worker i and job j, a conservative guide-derived estimate is

$$M_{ij}^{\mathrm{est}}=W_j+K_j+C_j+H_i,$$

where W is model-weight bytes, K is cache bytes, C is workspace bytes and H is reserved overhead bytes. Admit only if the estimate fits the measured free budget and all other constraints are met. Shared model weights and unified memory require careful accounting; this additive approximation can overcount sharing or omit transient allocation. Reserve atomically with the claim. Kubernetes node affinity places pods (DOC-043), not individual AI jobs; labels alone do not prove hardware or data authorization.

## 8.3 Identity and authorization

Use mutually authenticated TLS for worker/API transport, server hostname verification and an issuer dedicated to the intended trust domain. Resolve the principal from a verified certificate and current enrollment, never from worker_id or tenant_id in a request body. A valid CA signature is not sufficient authorization. Bind scopes to certificate identity; enforce revocation, expiration and job ownership on every state-changing operation. Do not trust proxy-provided identity headers unless the trusted gateway strips external values and authenticates its own upstream connection.

A fixture uses temporary test certificates and exact SHA-256 certificate fingerprints as a small enrollment registry. Production identity issuance, renewal, revocation propagation, mTLS endpoints and multi-tenant authorization require separate implementation and review. No CA keys are shipped.

## 8.4 Wire contract and resource bounds

A broker notification contains only schema version, opaque job ID and dispatch generation. It carries no executable code, model path, command, secret or tenant claim. Retrieve the authorized job specification from the authority after a successful claim. [Worker API contract](../examples/worker/protocol.md) defines operations, typed fields, lease behavior and error handling.

The dispatcher must use a specified canonical request representation before hashing (STD-004 is an informational reference). Do not describe Python sorted JSON as RFC 8785 compliance. Reject duplicate keys, unknown fields, oversized payloads, unsupported operations, invalid numeric ranges and unapproved artifact references. Use decimal strings for 64-bit fence/generation values on JSON interfaces; validate range before database conversion. Generation must be checked atomically when claiming; an older notification cannot claim a newer queued dispatch. The SQL example in Chapter 7 has been amended accordingly, but not executed against PostgreSQL.

## 8.5 Broker integration design

Provision a JetStream stream and a durable pull consumer per approved capability class with explicit acknowledgments, bounded storage/age, MaxAckPending, MaxDeliver, AckWait and bounded pull batch/bytes/time. Determine values from measured workload duration, network behavior and recovery requirements (DOC-042). Broker permissions restrict consumers to assigned subjects and acknowledgement operations; broker identity does not authorize an application claim. The outbox publisher has only its designated publish permissions. Never use the unauthenticated Compose smoke broker as a networked worker service.

Sequence: pull notification, validate, request claim, receive current generation/fence and scoped immutable input, verify digest, run an allowlisted handler, stage a bounded output, submit result, and acknowledge only after the authority confirms a durable decision. Stale/terminal generations require an authoritative disposition; an active attempt should not be stolen or blindly acknowledged. Lease renewal and broker progress acknowledgments are independent mechanisms. If lease renewal fails, stop the handler where possible and prevent result commit. Retention exhaustion and ambiguous outcomes require reconciliation. No arbitrary shell, arbitrary URLs or host filesystem paths from jobs.

## 8.6 Native and containerized build sequence

Run the [offline fixture](../examples/worker/README.md) first on each intended OS/architecture. Next select and approve exact worker image or binary, runtime/model artifact, dependency hashes and least-privilege configuration. Native services should run as a dedicated unprivileged identity, using the OS service manager only after foreground acceptance. Linux containers require nonroot execution, bounded resources and reviewed device access. No Docker socket mount, broad host paths or privileged GPU workaround. Never assume native acceleration is available inside a Docker Desktop Linux VM.

Proceed to service enrollment, authenticated broker/authority, synthetic job, stale generation and revocation tests, then one model correctness fixture and measured throughput comparison. Compare outputs using a predeclared tolerance appropriate to the model and backend, not a promise of identical floating-point results. [Figure 19](../diagrams/19.md), [worker acceptance](../validation/worker-acceptance.md) and the [visual walkthrough](../walkthrough/README.md) document these gates.

**Related figures:** [Figure 01](../diagrams/01.md) · [Figure 06](../diagrams/06.md)

---

[Previous: 07](./07-messaging-job-scheduling.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 09](./09-distributed-inference.md)
