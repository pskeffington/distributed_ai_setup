# 7. Messaging and durable distributed job scheduling

Status: DESIGNED / DAI-03.02. [Evidence register](../literature/messaging-crosswalk.md). A single PostgreSQL authority and NATS JetStream delivery layer are selected for the reference design. No cluster or integrated dispatcher has been run.

## 7.1 Delivery versus execution

Use durable pull consumers, explicit acknowledgment, bounded retention, bounded in-flight work and a capability-specific subject. The broker stores messages and distributes work; the job ledger owns admission, attempts, leases and terminal results. A JetStream PubAck confirms storage, not processing (DOC-023). A delivery can be repeated. The worker must obtain a current attempt from the authority before executing. See [Figure 06](../diagrams/06.md).

## 7.2 Transactional admission

Canonicalize the operation, tenant, immutable input identities and runtime parameters before computing the request SHA-256. The authorized dispatcher, not a worker-supplied tenant field, resolves the tenant from identity. A unique (tenant_id, idempotency_key) is the admission invariant. The same digest returns the existing job; a changed digest with the same key is rejected. Write the queued job and its first outbox generation in one database transaction (DOC-027, DOC-030). No broker call occurs inside that transaction. A rollback leaves neither record.

## 7.3 Lease and fencing contract

Lock the job row, read the authority's clock after the lock, verify queued state, current dispatch generation and remaining attempts, and increment a monotonic fencing token. Worker renewal and commit require the current owner, token, running state and unexpired lease. All fields must be checked within the same serialized row transition. Never use broker acknowledgment deadlines or worker wall time as authority time. PostgreSQL clock_timestamp is actual wall time, not monotonic; clock jumps affect lease timing and must trigger monitoring and controlled recovery. Fencing tokens, not timestamps, protect against a superseded attempt committing. A durable terminal transition accepts one immutable artifact reference only after scope and digest verification by the dispatcher.

## 7.4 Outbox publication and reconciliation

A publisher selects pending records using short DB transactions and row locking (DOC-028); claim each outbox row with a separate recoverable publisher lease before calling the broker. Publish generation-specific IDs (job ID plus generation), await PubAck, then mark that generation published. A crash between broker storage and DB marking may cause duplicate delivery; the JetStream duplicate window is bounded. A new dispatch generation uses a new ID so broker dedupe does not suppress an intentional retry. Reconciliation must recover expired publisher claims and queued jobs whose dispatch was lost through retention or delivery exhaustion. Bound retries, backoff and reconciliation rate. The prototype SQL below implements job admission, claim, commit and expiry/requeue, not a full outbox publisher. Do not deploy until its protocol and concurrency tests exist.

A duplicate notification for a running job must not independently execute or acknowledge away the last recoverable notification; defer or negatively acknowledge with bounded delay, and preserve reconciliation. After a durable terminal decision, acknowledge the associated delivery. If a worker dies, the expiry sweep atomically transitions the job to queued with a new dispatch generation, or failed at its attempt limit. Reconcile ambiguous external side effects separately; never automatically repeat non-idempotent operations. Cancellation serializes against commit and prevents later acceptance, but does not undo external effects.

## 7.5 Failure model and limits

The target invariant is at most one accepted terminal result per job, not exactly-once computation. It assumes one durable authority, row serialization, restricted dispatcher access, validated immutable artifacts and guarded transitions. A single database/broker instance has downtime and durability limits; replication, backups, restore, clock behavior and admission during partitions require separate tests. LIT-012 addresses repeated replicated-state-machine commands, not a cross-system atomic transaction. [Figure 17](../diagrams/17.md) illustrates the failure window.

## 7.6 Build order

1. Verify Docker or an isolated Linux container runtime and approved image identities.
2. Bootstrap the two isolated services using the [Compose reference](../examples/compose/README.md): PostgreSQL 18.7 and NATS 2.15.3 candidate tags, resolved to approved OCI digests before startup.
3. Apply the synthetic ledger schema and run its rollback-only SQL fixture. This is not an authenticated application API or broker integration.
4. Implement publisher leases, reconciliation, authenticated worker protocol, artifact storage and durable consumer provisioning as subsequent gates. Do not connect the lab's unauthenticated broker to other hosts or real workloads.
5. Port approved services to the [K3s procedure](../examples/k3s/README.md) only after persistence, service identity, policy, image approval, resource sizing and restore are defined.

See the [visual build walkthrough](../walkthrough/README.md) and [job acceptance protocol](../validation/job-acceptance.md).

DAI-03.03 extends the design in [Chapter 08](08-heterogeneous-workers.md) and changes the disposable SQL claim signature to accept generation; the smoke fixture checks stale-generation denial. The example is a fresh database schema, not an in-place migration. SQL execution remains unverified.

**Related figures:** [Figure 05](../diagrams/05.md) · [Figure 07](../diagrams/07.md) · [Figure 18](../diagrams/18.md)

---

[Previous: 06](./06-kubernetes-k3s.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 08](./08-heterogeneous-workers.md)
