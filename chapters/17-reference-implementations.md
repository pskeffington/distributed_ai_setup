# 17. Consolidated reference implementations

Status: DESIGNED / static preflight tested, DAI-06.02. This is the unified build sequence for the guide, not an integrated production application. The [reference build runbook](../examples/reference/README.md), [readiness register](../planning/build-readiness.json), [dependency register](../planning/dependency-register.md) and [integration acceptance](../validation/reference-acceptance.md) are the entry points. See the [reference-build source crosswalk](../literature/reference-build-crosswalk.md). The [access management register](../security/README.md) remains mandatory.

## 17.1 Select a reference profile

| Profile | Scope | Current evidence |
|---|---|---|
| R0 Offline | Local Python/JavaScript synthetic fixtures; optional CPU DDP | Selected isolated tests observed in earlier passes |
| R1 Compose | Separate internal PostgreSQL and NATS smoke containers | Config/schema authored, runtime not tested; intentionally no integrated messaging |
| R2 K3s | Single isolated Linux server, restricted namespace, DNS and arithmetic fixture | Publisher hashes recorded; download/boot/runtime pending |
| R3 Integrated single-site | Identity, MCP, dispatcher, broker, artifact service, native/container workers | Design only; implementation and security blockers |
| R4 Multi-site | Independent site-local compute, single active authority, separate recovery domain | Finite scenario only; live pilot deferred |

Native macOS and Linux/ARM workers are not required to join Kubernetes. Docker Desktop's optional Kubernetes environment is a distinct development profile; do not substitute it for pinned K3s or claim equivalent network enforcement. No public listeners or direct worker-to-storage/database access.

## 17.2 Reproducibility and dependency control

Keep each exact source revision, OS/architecture, binary/package/OCI digest, model and tokenizer revision, license and advisory review, build/config hash and execution record. A candidate tag is not an immutable pin. K3s has a release-specific lock recording four publisher SHA-256 values; actual verification remains pending. PostgreSQL and NATS candidate tags lack approved image digests. Do not fabricate digests or bypass the unresolved lock. Review compatible architecture-specific manifests and full transitive dependencies before installation. No global dependency or open-source compliance clearance.

Run the static preflight before planning each next stage. It validates gate structure, dependency references and digest syntax, reports unresolved pins and never authorizes deployment. Independent reviewers record actual evidence before marking a gate accepted; a JSON status is not a security proof.

## 17.3 Build order

1. Reproduce offline fixtures, record exact command, exit, source hash and scope. Do not treat expected output as observed evidence.
2. Approve disposable network and target dependencies. Complete G01-assigned transport/segmentation/recovery checks before smoke startup; keep later service paths closed. Complete G05 issuer/grant authority before authenticated worker integration. The [network](../validation/network-acceptance.md) and [access-control](../validation/access-control-acceptance.md) schedules assign actual component and integrated retests to their existing gates.
3. Execute the isolated Compose and K3s smoke procedures separately. Validate configuration, approved images, readiness, restricted policy and synthetic results. Preserve logs and actual captures.
4. Implement real grant authority, service identities, broker permissions, dispatcher/outbox, worker and immutable artifact interfaces. Verify concurrency, revocation, approval and durable state transitions.
5. Implement MCP and selected model runtime with bounded synthetic workload and quality gates. Native workers use the authenticated job protocol.
6. Integrate approved components in a new site-local cluster, with persistence, namespace policy, effective RBAC, resource controls and tested rollback.
7. Measure performance and recovery, then obtain independent review and explicit deployment authorization. Multi-site pilot remains separately gated.

## 17.4 Blocking interface decisions

The earlier SQL schema and worker contract do not implement the recovery incarnation required by Chapter 16. Before R3, use a canonical UUID representation across MCP/dispatcher/worker APIs (the MCP fixture currently uses 32 hex), define epoch + generation + fence on every assignment and durable commit, atomically consume exact approval and idempotency records, implement recoverable publisher leases and reconciliation, and implement object-level access. An epoch must be allocated by a separately protected recovery authority outside rollback-prone state. Test former-writer fencing and uncertain external effects before reopening. Do not claim that combining standalone examples supplies this implementation.

## 17.5 Visual setup and acceptance

Follow the [walkthrough](../walkthrough/README.md) for upstream visual references and actual capture requirements. Docker Compose config --quiet validates resolved configuration but not runtime security (DOC-081). Kubernetes auth can-i checks API authorization but not admission, application or network policy (DOC-082). The build register separates each gate; [Figure 29](../diagrams/29.md) summarizes the dependency order. No Docker/K3s deployment or screenshots executed in this pass.

**Related figures:** [Figure 01](../diagrams/01.md) · [Figure 05](../diagrams/05.md) · [Figure 06](../diagrams/06.md) · [Figure 12](../diagrams/12.md) · [Figure 18](../diagrams/18.md) · [Figure 19](../diagrams/19.md) · [Figure 23](../diagrams/23.md) · [Figure 24](../diagrams/24.md) · [Figure 26](../diagrams/26.md) · [Figure 27](../diagrams/27.md)

---

[Previous: 16](./16-multisite-recovery.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 18](./18-operations-maintenance.md)
