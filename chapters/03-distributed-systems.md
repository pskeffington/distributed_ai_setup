# 3. Distributed ordering and failure semantics

Status: DESIGN / REVIEW, DAI-01.03 (2026-12-06). Source-page verification and a synthetic causal-order check completed. Durable execution and live recovery are not validated.

## 3.1 Causality is not wall time

Lamport (LIT-010, pp. 559–561) defines a strict partial order over events using process-local order, send-before-receive relations and transitivity. Concurrent events need not share a clock value. A logical counter satisfies the clock condition:

$$a\rightarrow b\implies C(a)<C(b).$$

The converse is false. An integer implementation of IR1/IR2 is to increment the local counter on each internal or send event and set it to max(local, received)+1 on a receive event. Lexicographic order by (counter, stable process ID) extends the causal order for a fixed trace, but is not consensus, a delivery guarantee, a trusted timestamp or proof of an external side effect. Persist the clock lower bound across restart or restore it from an explicit predecessor event before accepting causally dependent work. A new process-incarnation ID distinguishes identity but does not by itself preserve cross-restart causality. Carry causal message IDs and counters across restarts. Never use worker-reported wall time as authority for lease ownership. Record UTC time separately for audit, and use monotonic clocks for local duration.

### Synthetic exercise

Coordinator A records a=1 and sends b=2. Worker B records c=1, receives b at d=max(1,2)+1=3 and sends e=4. A receives e at f=max(2,4)+1=5. Independent worker C records g=1 and h=2 without messages. Thus g and b are concurrent although C(g)<C(b). This example is guide-derived, not a reproduction of Lamport's figures.

Run the dependency-free check with `node examples/check-causal-order.mjs` from this guide directory (Node.js supporting ES modules required; no package install). The eight-event trace has 14 causally ordered pairs; all satisfy the condition. This checks the finite example, not the general proof or a distributed deployment. General argument: strict increase on every generating edge implies strict increase along each finite causal path.

## 3.2 Durable job control — proposed contract

A single authorized transactional job-state authority is the initial pilot design. Keep the queue as a delivery mechanism, not the source of truth. Do not confuse log ordering with application-level deduplication. Raft (LIT-012, official proceedings abstract and extended version section 8, p.13) is a candidate replicated-log foundation for a later HA authority; quorum membership, implementation guarantees and client semantics require separate review. The extended paper addresses response-loss retries by retaining client command IDs and associated responses in the state machine. This supports the need for deduplication, not the specific transactional outbox or fencing protocol below. No custom consensus implementation is proposed.

| Record | Required fields |
|---|---|
| Job | job_id, tenant_id, idempotency_key, canonical_request_digest, state, state_version, max_attempts |
| Attempt | job_id, attempt_number, worker_id, fencing_token, authority-managed lease expiry |
| Artifact | immutable object ID, digest, byte count, producer attempt, access scope |
| Event | event_id, job_id, process incarnation, local logical counter, causal message ID, UTC audit timestamp, transition version |

The request digest includes operation, immutable input identities, model/runtime version and parameters. A unique (tenant_id, idempotency_key) admits one job; the same key with different digest is a conflict. Submission and durable dispatch intent are recorded in one transaction; a dispatcher may publish the intent more than once. A worker claims only a queued job in an atomic transition that increments attempt and fencing token. Renewals and completion must match the current token, owner, running state and unexpired lease, as judged by the authority. A result is staged in an immutable object; validate its digest and scope, then conditionally commit its reference and terminal state in one authority transaction. The broker acknowledgement follows that durable commit (or an authoritative duplicate/no-op decision). Recovery replays durable dispatch intents, not guessed wall-clock order.

A lost acknowledgement can cause redelivery and computation may occur more than once. The intended guarantee is at most one accepted terminal result per job, conditional on the transactional authority, immutable artifacts and atomic fencing check. This is NOT exactly-once arbitrary side effects: email, writes to external systems or tool calls require destination-supported idempotency or reconciliation before retry. No automatic retry for ambiguous non-idempotent effects. Unreferenced staged objects are quarantined and cleaned only after an approved retention window. Do not mark cancellation complete merely because a worker stopped responding; cancel is an authority transition fencing future result commits, with cooperative termination and separate side-effect reconciliation.

## 3.3 Failure injection and acceptance

All tests below are specified, NOT RUN. Use disposable synthetic jobs, no real patient data, credentials or external writes. Record code revision, authority and broker versions, model digest, fixed input, commands, exit status, event trace and artifact hashes.

| ID | Injected condition | Required observation |
|---|---|---|
| ORD-01 | Reorder independent messages and skew worker UTC | Causal links obey logical clock condition; timestamp order not used to grant ownership |
| JOB-01 | Same key/digest delivered twice concurrently | One job identity; one terminal result reference |
| JOB-02 | Same key/different digest | Conflict, no second job |
| JOB-03 | Crash after commit before acknowledgement | Redelivery returns durable result without a second commit |
| JOB-04 | Worker A lease expires; worker B claims; A returns late | A's stale fencing token rejected, B may commit |
| JOB-05 | Broker fails after durable submission | Pending dispatch replayed; no lost accepted job |
| JOB-06 | Authority unavailable or site partitioned | No new claims, renewals or result acceptance without authority; existing local compute may stage but not publish |
| JOB-07 | Cancellation races completion | Exactly one terminal transition; cancellation does not assert undo of effects |
| JOB-08 | Corrupt staged artifact or unauthorized tenant | Commit rejected; no cross-tenant artifact access |
| JOB-09 | Retry budget exhausted | Terminal failed status; no unbounded retry |
| JOB-10 | Ambiguous external side effect | No blind retry; reconciliation required |

See [Figure 07](../diagrams/07.md) and [Figure 16](../diagrams/16.md). No cross-site pilot until network egress, identity, authority recovery and independent security acceptance are complete. A compatible macOS or Linux host may serve as a pilot coordinator after architecture, memory, OS, storage, service persistence and recovery are verified; single-host coordination does not provide high availability. Chapter 07 must select and pin broker/database implementations and implement these tests before acceptance.

[Claim-level crosswalk CW-013–017, CW-021 and CW-022](../literature/crosswalk.md). Eleven specified fault-injection cases (ORD-01 and JOB-01–10), none executed.

**Related figures:** [Figure 06](../diagrams/06.md)

---

[Previous: 02](./02-network-communication.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 04](./04-network-infrastructure.md)
