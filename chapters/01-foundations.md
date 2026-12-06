# 1. Foundations of distributed AI

Draft, not publication-ready. Distributed AI describes multiple distinct patterns: independent task parallelism, replicas serving requests, coordinated training, partitioned model execution and decentralized learning. These are not interchangeable. Ray demonstrates a task/actor abstraction (LIT-001); Megatron-LM explores intra-layer partitioning (LIT-003); Petals demonstrates specialized Internet-distributed model execution (LIT-004); federated learning aggregates locally trained updates (LIT-002). The cited applications are introductory anchors; consult the crosswalk for source-specific inspection depth.

## 1.1 Engineering model

For a fixed workload, define measured baseline runtime T1 and distributed runtime Tp for p comparable workers. Speedup S(p)=T1/Tp; efficiency E(p)=S(p)/p. These are definitions used by this guide, not extracted equations. For heterogeneous machines, report aggregate throughput, per-worker capacity and normalized comparison against a specified baseline rather than treating p as identical resources.

A simple serial transfer approximation is Tcomm = L + B/R, with one-way startup latency L (s), payload B (bytes), effective transfer rate R (bytes/s), and Tcomm in seconds. This ignores contention, serialization, retransmissions and overlap; measure those rather than generalizing this estimate to collectives. Compare independent job replication before splitting a model across nodes. Capacity, network, memory and workload characteristics determine whether coordination overhead outweighs useful parallelism.

## 1.2 Fixed and scaled workload models

LIT-006 p. 483 describes sequential overhead as a constraint on parallel execution. The normalized fixed-workload formula below is explicitly printed in LIT-007 p. 532, not attributed as a verbatim equation in LIT-006.

$$S_A(N)=\frac{1}{s_1+(1-s_1)/N}$$

Let $N\ge1$ be an integer count of comparable processors and $s_1\in[0,1]$ the serial fraction of the single-processor runtime. Derivation: normalize baseline to 1, keep serial runtime unchanged and divide parallelizable runtime by N. No communication, scheduling or imbalance overhead. For $s_1>0$, the limit is $1/s_1$; at N=1 speedup is 1; at $s_1=0$ speedup is $N$; at $s_1=1$ speedup is 1.

LIT-007 p. 533 defines scaled speedup using serial fraction $s_N$ on the parallel system, not $s_1$:

$$S_G(N)=s_N+N(1-s_N)=N-(N-1)s_N.$$

The two formulas address different workload definitions and their serial fractions must not be treated as interchangeable measurements. See [Figure 14](../diagrams/14.md) for illustrative fixed-workload curves. For independent document or transcription jobs measure jobs per unit time as well as per-request latency. Do not infer accelerator capacity from processor count.

## 1.3 Communication-aware extension (guide-derived)

For a fixed workload, $T_N=T_1[s_1+(1-s_1)/N]+C_N$, where $C_N$ is nonoverlapped incremental coordination time in seconds, $C_1=0$. This additive model is an assumption, not a source equation. A parallel configuration beats the baseline only if $C_N<T_1(1-s_1)(1-1/N)$. For example, with T1=100 s, s1=0.05 and N=8, ideal time is 16.875 s and the overhead budget for any speedup is 83.125 s. A target speedup of 4 instead requires C_N <= 8.125 s. These are illustrative arithmetic values, not measurements. A separate communication study must identify message count, effective throughput, contention and critical-path overlap.

## 1.4 Laboratory exercise

Use identical synthetic inputs and fixed workload definition. Compare one worker, two local workers, and one remote worker only after authorization. Record payload bytes, latency, throughput, p50/p95 job latency, model/runtime digest, peak RAM and failure recovery. Separate warm/cold runs, repeated trials, uncertainty and hardware differences. A speedup claim requires measured baseline and comparable outputs. No experiments performed.

## 1.5 Source crosswalk

LIT-001 supports task/actor architecture; LIT-002 decentralized learning; LIT-003 model partitioning; LIT-004 specialized WAN inference. The foundational crosswalk records inspected locators for LIT-006 and LIT-007; independent review remains pending.

[Claim-level crosswalk CW-001–008, CW-010 and CW-020](../literature/crosswalk.md). Gustafson explicitly references Amdahl in reference 1, p.533.

---

[Contents](../README.md) · [Source index](../literature/README.md) · [Next: 02](./02-network-communication.md)
