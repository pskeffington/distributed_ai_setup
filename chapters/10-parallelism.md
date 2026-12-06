# 10. Data, tensor and pipeline parallelism

Status: DESIGNED / partial CPU fixture evidence, DAI-04.02. [Literature crosswalk](../literature/parallelism-crosswalk.md). Distinguish training synchronization from independent inference replication in Chapter 9.

## 10.1 Data parallelism and the gradient estimand

Each replica holds a model, processes its data shard and participates in gradient synchronization (LIT-019). Let rank i have n_i examples and mean local gradient g_i. For an additive per-example loss the global mean gradient is

$$g=\frac{\sum_i n_i g_i}{\sum_i n_i}.$$

The unweighted rank mean equals this estimand for equal shard sizes, or by coincidence; it is not generally correct for unequal shards. If DDP averages across D ranks, multiply each local summed loss by D/N, where N is the total number of contributing examples. For masked token loss, count contributing tokens instead of examples when that is the declared estimand. Gradient accumulation must use the intended total denominator across microbatches. This derivation assumes fixed parameters, aligned reduction calls and additive objectives, not batch-dependent loss or arbitrary batch normalization equivalence.

The actual [two-rank CPU fixture](../examples/parallelism/README.md) uses unequal shard sizes 1 and 2, a scalar linear model w=2, x=(1,2,3), y=(0,1,1), squared error. Analytically g=2(2+6+15)/3=46/3. Both ranks matched 15.333333333333 in float64. No optimizer update, accelerator, cross-host communication or throughput claim.

For a single uncompressed gradient tensor of G bytes and D ranks, the guide's Chapter 2 equal-chunk ring model estimates per-rank send bytes 2(D-1)G/D. Bucketing, overlap, precision, optimizer sharding and alternate algorithms change real traffic/time. Data parallelism alone does not shard model weights.

## 10.2 Tensor parallelism

Shoeybi et al. (LIT-003, §3, PDF pp.4–5) partition transformer matrix multiplications within layers. For X in R^(m×h), A in R^(h×u), B in R^(u×h), split A by columns A_i and B by corresponding rows B_i. A separable elementwise nonlinearity phi permits

$$Y=\sum_{i=1}^{p}\phi(XA_i)B_i.$$

The final sum combines partial outputs. Applying the nonlinearity to separately computed additive row-shard contributions would generally be incorrect. This is a guide normalization of the source equations and Fig.3. The source's MLP and attention blocks together use two forward and two backward all-reduces per transformer layer. Other tensor-parallel implementations may use different operations, tensor sizes or sequence sharding.

For a simplified forward-only model with L such layers, p ranks, m activation rows, hidden dimension h and q bytes/element, set payload A=m h q bytes per collective. Assuming equal chunks, identical effective payload rate R bytes/s, startup alpha seconds, sequential rounds, no overlap and no other transfers,

$$T_{TP}=2L\left[2(p-1)\alpha+\frac{2(p-1)A}{pR}\right].$$

This is a guide-derived estimate, not a universal bound. The formula excludes embeddings, sampling, compute, network contention, retries and backward traffic. The source's full training path has four per-layer collectives, but not necessarily identical tensors or overlap. For 32 layers, four ranks, 1024 rows, 4096 hidden features and two bytes/element, A=8 MiB. At assumed effective 1, 10 and 100 Gbit/s and 0.1 ms startup, communication alone is 6.4809, 0.6826, 0.1028 seconds respectively. These are hypothetical payload rates, not measured NIC speeds. See [Figure 21](../diagrams/21.md).

## 10.3 Pipeline parallelism

GPipe (LIT-018, pp.3–4, Fig.2c) partitions consecutive layers across accelerators, processes microbatches and accumulates gradients before a synchronous update. It reports bubble overhead of order (K-1)/(M+K-1). For a deliberately simplified forward-only pipeline of K balanced stages, M independent microbatches, one fixed service time tau per stage and negligible transfer/queue overhead:

$$T=(M+K-1)\tau,\quad U=\frac{M}{M+K-1},\quad F_{idle}=\frac{K-1}{M+K-1}.$$

This exact utilization is derived from the finite schedule, not a claim about arbitrary forward/backward schedules. K=1 gives U=1; M=1 gives U=1/K. Increasing M reduces bubble fraction at fixed tau, but changing microbatch size changes compute and memory. For K=4, M=16, U=16/19=84.21%. For unbalanced fixed forward stages with unlimited buffering and no transfer constraints, the bottleneck limits steady throughput to the inverse of the slowest stage time. Measure activation payload and both directions for training; stages and dependencies vary with model architecture. Autoregressive decoding has additional sequential token dependencies, so independent microbatch assumptions require explicit justification.

## 10.4 Hybrid placement decision

For simple orthogonal groups with data degree D, tensor degree P and pipeline degree K, required ranks equal DPK. The product is a placement count, not a memory or throughput guarantee. Keep frequent collectives on verified fast compatible accelerator links; pipeline boundaries require measured activation traffic and compatible runtimes. Cross-site independent jobs remain the first choice when a replica fits. Do not stretch synchronous groups across a WAN on aggregate-memory reasoning alone. Verify every stage fits including optimizer, gradient, activation, cache and reserve. Sharded optimizer/state approaches are future candidates, not equivalent to ordinary DDP.

## 10.5 Build and acceptance

Run the observed CPU fixture first, then the analytical model. The [parallelism preparation guide](../examples/parallelism/README.md) records versions, build order and proposed distributed validation. For actual Docker/K3s training require approved images, compatible accelerator drivers, device allocation, rank/rendezvous authentication, network policy and measured connectivity before starting. Do not expose rendezvous or collective ports to untrusted peers. Select the framework version before tensor/pipeline API usage. DOC-051 is alpha documentation, not an implementation pin.

[Acceptance](../validation/parallelism-acceptance.md) separates executed DDP and mathematical checks from unrun multi-node, GPU, tensor and pipeline tests. [Visual walkthrough](../walkthrough/README.md) links original paper figures and capture gates; source figures are not deployment screenshots.

**Related figures:** [Figure 08](../diagrams/08.md) · [Figure 15](../diagrams/15.md)

---

[Previous: 09](./09-distributed-inference.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 11](./11-federated-learning.md)
