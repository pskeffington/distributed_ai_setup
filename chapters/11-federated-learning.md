# 11. Federated learning

Status: DESIGNED / synthetic numerical fixture checked, DAI-04.03. [Source crosswalk](../literature/federated-crosswalk.md). No remote training, confidential data, differential privacy or secure aggregation implemented.

## 11.1 Objective and data ownership

Federated learning coordinates local training while retaining raw training records at participating data owners. Unlike ordinary data-parallel training, local clients can perform multiple optimization steps between synchronization rounds. The sample-weighted finite-sum objective from McMahan et al. (LIT-002, PDF p.3, Eq.1 and following decomposition) is

$$F(w)=\sum_{k=1}^{K}\frac{n_k}{N}F_k(w),\quad F_k(w)=\frac{1}{n_k}\sum_{i\in P_k}\ell_i(w),\quad N=\sum_k n_k.$$

Here K clients hold disjoint index sets P_k, positive sample counts n_k, common parameter vector w and compatible per-example loss. Define the weighting unit before training; sample-weighted and client-weighted objectives answer different questions. Overlapping records, masked tokens or sample weights require an explicit revised denominator.

## 11.2 Synchronous round and partial participation

Each authorized selected client receives the same immutable base model and round ID, performs a declared local training procedure and returns a bounded versioned update. For the guide's accepted cohort A_t with positive declared and verified weights,

$$w_{t+1}=\frac{\sum_{k\in A_t}n_k w_{k,t+1}}{\sum_{k\in A_t}n_k}.$$

This is a normalized accepted-cohort variant. Algorithm 1 in LIT-002 prints a full-K aggregation with n_k/N after sampling a subset; this guide does not assume its notation settles dropout or missing-update handling. With all clients, the formulas agree. With partial or nonrandom participation, the accepted cohort can change the objective. One local full-batch gradient step from the shared base at the same learning rate and all-client participation matches a centralized gradient step for additive loss. Multiple local steps do not generally match it.

Reject duplicated client identities, stale base versions, unauthorized updates, mismatched architecture, invalid sample counts and nonfinite values. Freeze membership before aggregation; if the predeclared minimum is not met, abort without advancing the model. A new round requires a fresh identifier. Commit the accepted cohort, input digests, aggregate digest and model version atomically; late results cannot amend a committed round. The job authority in Chapter 7 is a candidate substrate, not a completed federated service.

## 11.3 Statistical and systems heterogeneity

FedProx (LIT-020, PDF p.4, Eq.2) changes the local objective to

$$h_k(w;w_t)=F_k(w)+\frac{\mu}{2}\lVert w-w_t\rVert_2^2,\quad \mu\ge0.$$

It also models variable local solver progress. At mu=0 the penalty vanishes; a positive penalty constrains drift from the common base, not a guarantee of better accuracy. The source uses its own sampling and aggregation convention. The guide's proximal variant uses a full-participation, sample-weighted average of local full-batch steps, and is not an exact FedProx reproduction.

The deterministic fixture uses two synthetic scalar objectives F_A(w)=(w+2)^2/2 and F_B(w)=2(w-3)^2 with counts 2 and 8, learning rate 0.1, common start 0. The global optimum is 92/34 = 2.705882. Curvature and local optima differ, exposing drift under multiple local steps. Compare 20 rounds:

| Procedure | Final parameter | Global objective |
|---|---:|---:|
| one_step | 2.705217 | 2.352942 |
| five_steps | 2.500411 | 2.424712 |
| proximal_five_steps | 2.524612 | 2.408801 |
| drop_B | -1.999947 | 39.999150 |
| Analytical optimum | 2.705882 | 2.352941 |

The drop-B scenario intentionally relaxes the minimum to one client to demonstrate selection bias; it is not the approved default. No inference from this one scalar example to neural-network convergence, clinical outcomes or production privacy. [Figure 22](../diagrams/22.md) and [fixture](../examples/federated/README.md).

## 11.4 Evaluation design

Compare a centralized permitted synthetic baseline, local-only models, full-participation one-step averaging, multiple local steps, and a declared proximal variant. Separate data heterogeneity (label, covariate and conditional shifts) from system heterogeneity (compute, availability and link capacity). Use the same fixed synthetic population across controlled IID-style randomized and non-IID partitions, report client sizes, held-out sample counts, seeds, optimizer, local steps, participation and round deadlines. The source's label-sharded MNIST experiment is a methodological anchor, not a reproduced result. Use fixed evaluation cohorts where possible; changing participation can confound round-to-round metrics. Report sample-weighted and macro-client metrics separately, per-client distribution where disclosure is safe, coverage, failed rounds, and worst-case performance with uncertainty. No confidential client summaries in public evidence.

## 11.5 Privacy and adversarial boundaries

Data locality is not a formal privacy guarantee. Shared gradients/updates may expose training information (LIT-022). TLS protects transport, not an authorized receiver's access. Secure aggregation (LIT-021) can protect individual updates from an aggregator under protocol-specific assumptions; it does not eliminate leakage from aggregate or final model, poisoning, collusion or metadata exposure. Select and independently verify threshold, dropout, quantization/overflow and adversary assumptions before using any secure aggregation implementation. Do not design a custom cryptographic protocol.

Differential privacy is a separate mechanism. Specify the protected unit, adjacency, clipping sensitivity, noise mechanism, accounting across rounds and composition, and the declared epsilon/delta before any DP claim (STD-005). Do not claim privacy from simply clipping or adding unspecified noise. Treat membership, model updates and checkpoints as potentially sensitive. Enforce enrollment, per-round scope, bounded sizes, approved training code, retention and consent/governance. No raw dataset transfer, unrestricted shell, or real personal data in the reference fixtures.

## 11.6 Communication and deployment

For U participating clients, P transmitted scalar parameters and q bytes per scalar, full-model unicast downlink plus same-sized uplink costs 2UPq application payload bytes per round. A client sends and receives Pq bytes each direction. This excludes headers, retries, compression, secure aggregation overhead, multicast and rejected updates; count actual bytes in each direction. Example: 10 clients, 10 million parameters, FP32 (4 bytes) yields 800 MB decimal per round in aggregate and 80 MB per client. At 20 rounds the assumed aggregate is 16 GB. Fewer communication rounds do not necessarily imply fewer bytes, less wall time or better utility.

Use authenticated coordinator and separate data-owner worker boundaries; distribute model references/digests, not host paths. Keep datasets within each authorized data-owner boundary. [Figure 09](../diagrams/09.md). Start with an offline synthetic simulation; then use approved isolated containers with separate read-only synthetic partitions and a coordinator. Only after policy, version and identity checks move to K3s or routed private sites. No unauthenticated federation service.

## 11.7 Build and acceptance

Run the dependency-free [numerical fixture](../examples/federated/README.md). Flower is a candidate implementation; its official tutorial explains strategy and evaluation callbacks (DOC-052), but no release is selected or installed. Review and pin the runtime, images, training code, model and partition manifest before running an isolated simulation. See [visual walkthrough](../walkthrough/README.md), [acceptance](../validation/federated-acceptance.md) and prior network/worker/cluster gates. No actual federation, runtime UI capture, secure aggregation or DP tests completed.

---

[Previous: 10](./10-parallelism.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 12](./12-mcp-agents.md)
