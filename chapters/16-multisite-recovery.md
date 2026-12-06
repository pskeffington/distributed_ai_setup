# 16. Multi-site deployment, partitions and disaster recovery

Status: DESIGNED / finite state fixture checked, DAI-07.01. [Source crosswalk](../literature/recovery-crosswalk.md). All sites and identities in this chapter are synthetic. No field pilot or live network changes.

## 16.1 Consistency boundary

Gilbert and Lynch (LIT-023, inspected PDF pp.2–4) define atomic/linearizable data objects, availability and arbitrary message loss, then prove their asynchronous impossibility result in §3.1 Theorem 1. The result is not a general instruction to choose any two product features or an uptime formula. For the job authority, prefer consistent authorized state transitions over accepting writes from disconnected partitions. A denied/unavailable response is not successful job admission. An isolated worker may finish bounded pure computation only if its existing authorization and data policy permit; it cannot publish an authoritative result or renew its own lease. Stop work when authorization cannot be established, and reconcile external effects separately.

## 16.2 Reference topology and fault domains

| Domain | Function | Failure behavior |
|---|---|---|
| Site A | Active job authority, broker and artifact gateway; site-local Linux cluster | Loss of authority suspends new authoritative operations |
| Site B | Independent compute, approved cache and optional site-local cluster | May reach authority only through approved routed/private path |
| Recovery domain | Independently protected backups, policy and recovery control | No automatic active writer; isolated restore |
| Management | Separate human recovery access and identity control | Never dependent solely on failed workload tunnel |

Use nonoverlapping site, pod, service and overlay ranges. Keep cluster membership site-local initially. Prefer independent jobs across WAN over synchronous collectives. Each site has separate VLAN/host enforcement, dual-stack egress, approved DNS and time services. A remote worker connects only to the broker, dispatcher and artifact interfaces specified in Chapters 4, 5 and 8; no direct database, archive, cluster API or management access. Site gateway health does not prove workload reachability. Verify paths separately and deny unauthorized bypass during failover. [Figure 27](../diagrams/27.md).

## 16.3 Failure state machine

The single-authority pilot is deliberately not HA. Use authoritative leases and increasing per-job fences from Chapter 7. WAN loss denies remote claims, renewals and commits; an expired attempt may be requeued by the surviving authority under a new generation/fence. Broker recovery reconstructs notifications from the durable ledger. Do not acknowledge uncertain results as committed. Policy outage or identity revocation denies protected actions; restore the current grants, not historical permissions alone.

A database restore can roll back fence counters, job IDs and idempotency records. A fence alone is therefore insufficient across disaster recovery. Extend the future protocol with a recovery incarnation (epoch) bound to every authenticated assignment, approval, dispatch and commit, in addition to generation and fence. An independently protected recovery authority must allocate a never-reused incarnation and prevent the former writer from accepting requests. The restored ledger cannot certify its own previous high-water mark. If exclusivity or recovery history is uncertain, keep admission closed. This is an additional integration requirement, not implemented in the Chapter 7 SQL or Chapter 8 API.

Restoring an earlier cut can lose acknowledged transactions. Reconcile surviving client receipts, external effects, artifact references and idempotency history before retrying uncertain work. If evidence is unavailable, quarantine ambiguous jobs rather than automatically repeating them. The at-most-one accepted result invariant applies within intact authoritative history; no blanket exactly-once or zero-loss guarantee across rollback.

## 16.4 Backend recovery

PostgreSQL 18 §26.3 requires a mechanism preventing the former primary from returning as a concurrent writer (DOC-078); replication alone does not select and fence the writer. Asynchronous replicas may lag. Select and independently validate a supported failover manager or reviewed manual procedure; do not promote merely because heartbeat failed. The initial reference remains manual isolated restore.

For K3s, use the selected datastore's supported backup/restore procedure and secure recovery of the original server token (DOC-079). Restore application data and configuration separately. Embedded etcd HA is a distinct profile. For a majority-based group of N voting members, quorum is floor(N/2)+1, so three voters tolerate one loss and five tolerate two, assuming other requirements hold. Placement in distinct failure domains matters; two sites do not inherently tolerate either site's loss. Do not invent a consensus protocol. etcd v3.6 restoration creates a new logical cluster and discusses revision bump and compaction for watch-cache invalidation (DOC-080); use the compatible K3s-specific procedure, not an unreviewed generic etcd restore command.

## 16.5 Operational recovery sequence

1. Declare incident, halt admissions, preserve sanitized logs and isolate suspect paths. Use independent management access.
2. Establish failure scope and confirm the former writer is fenced. If uncertain, do not promote.
3. Select the verified backup/replica cut, record expected data loss, restore into isolation and check all artifact references and database state.
4. Restore current grant/revocation history and allocate a new externally controlled recovery incarnation. Revoke stale sessions and assignments; reconcile lost acknowledgments and ambiguous external effects.
5. Rebuild broker notifications from authorized ledger state. Verify network, DNS, egress, identity, storage and negative authorization tests.
6. Obtain independent recovery approval, reopen bounded admission, monitor and rebuild redundancy. Failback is another controlled migration, not automatic reversal.

Set workload-specific RPO and RTO before rehearsal (Chapter 13). Record disruption timestamp, recovered authoritative cut, missing transactions, validation completion and approval. A restored process listening on a port is not readiness. [Recovery runbook](../examples/recovery/README.md) and [acceptance](../validation/recovery-acceptance.md).

## 16.6 Executable finite scenario

The dependency-free [fixture](../examples/recovery/recovery-fixture.mjs) checks 26 sequential transitions, including stale leases, disconnected workers, revoked assignments and a restored fence number under a new incarnation. Fencing, policy validation, recovery-cut verification and reconciliation are simulated inputs, not implemented services. No concurrent execution, network, consensus, database, actual failover or RPO/RTO measurement. [Observed results](../validation/evidence/recovery-fixture.json). [Figure 28](../diagrams/28.md) shows the recovery gate sequence.

**Related figures:** [Figure 03](../diagrams/03.md) · [Figure 07](../diagrams/07.md) · [Figure 12](../diagrams/12.md) · [Figure 17](../diagrams/17.md) · [Figure 24](../diagrams/24.md)

---

[Previous: 15](./15-performance.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 17](./17-reference-implementations.md)
