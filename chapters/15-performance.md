# 15. Performance measurement and communication optimization

Status: DESIGNED / same-host microbenchmark observed, DAI-06.01. [Source crosswalk](../literature/performance-crosswalk.md). Optimize only after correctness, access management and security acceptance; never disable controls to improve a benchmark.

## 15.1 Define the comparison before execution

Distinguish fixed-workload completion time, scaled workload throughput, interactive latency, successful goodput under service objectives, and recovery. For fixed workload and equivalent outputs, speedup S=T1/Tp; efficiency S/p applies only to comparable resources with a defined p. Heterogeneous workers require capacity, cost and resource-specific denominators. Use the same input manifest, model, tokenizer, runtime, precision, output quality threshold and workload deadline. Record offered versus achieved load. Changing quantization or model quality is a separate comparison. Report errors, timeouts, cancellations and rejected work; never compare only successful requests while dropping failures.

A closed-loop client sends the next request after completion; it suppresses new arrivals during stalls. An open-loop schedule submits according to a declared arrival process independently of prior completion, with bounded outstanding work and explicit overload outcomes. Batch/offline testing answers another question. DOC-077 defines benchmark-specific scenarios and quality constraints; this guide is not an MLPerf submission.

## 15.2 Measurement hierarchy

| Layer | Measure | Scope |
|---|---|---|
| Same-host IPC | Echo latency and completed application payload | Software baseline only |
| Authorized network | Path MTU, RTT, forward/reverse payload rate, loss and concurrent streams | LAN/routed/overlay separately |
| Service | Authenticated request, queue, execution, artifact transfer and durable commit | Trace correlated by job ID |
| Model | TTFT, TPOT, output throughput, quality, memory and failures | Chapter 9 definitions |
| Distributed workload | Fixed/scaled speedup, collective costs, per-stage utilization and recovery | Chapters 10–11 assumptions |

Use monotonic elapsed timing on the same clock. Cross-host timestamps require synchronization and a measured error bound; RTT/2 is not a measured one-way delay (STD-010). RFC 6349 motivates path MTU, RTT and bottleneck characterization before controlled TCP tests; it does not specify this application's echo benchmark. Record exact tool version, direction, topology category, concurrency, payload, socket settings where applicable and both endpoint resource utilization. Do not load-test any network without explicit permission and bounded duration/rate.

## 15.3 Repeatability and statistics

Predeclare configurations, run count, warmup, trial length, timeout, failure handling, acceptance thresholds and stopping criteria. Randomize or balance trial order. Keep cold/warm states separate. Preserve raw observations, failures and exact configuration; never retry a failed run silently. For sorted observations x_(1) through x_(n), the nearest-rank q quantile is x_(ceil(q n)), for 0<q<=1. Report which estimator is used. In this fixture p50 and p95 are computed within each trial, then the median across three trials. This is not a pooled p95 or a population confidence interval. With 32 observations, p95 is the 31st order statistic and is noisy. Three repeats are descriptive only. For a larger comparison, estimate between-run variability and uncertainty at the independent-run level; avoid treating correlated requests as independent replicates. Retain quality and error-rate gates even when reporting speed.

## 15.4 Observed IPC baseline

The dependency-free Python fixture uses a same-process socketpair with an echo thread, a fixed closed-loop request size, eight untimed warmup exchanges and 32 timed exchanges per trial, three fresh socket pairs per payload size, seeded order. All received bytes were compared with the input after each timed interval. Timing spans send plus full echo receipt, excluding subsequent equality check. The echo metric counts one useful request payload per round trip: size times sample count divided by the sum of timed intervals, in MiB/s. It excludes inter-request verification and is not end-to-end wall-clock throughput, bidirectional wire rate, TCP or NIC capacity.

| Payload | Trials | Median trial p50 (us) | Median trial p95 (us) | Median trial echo MiB/s |
|---:|---:|---:|---:|---:|
| 64 B | 3 | 16.455 | 40.642 | 3.178 |
| 4096 B | 3 | 17.617 | 61.783 | 172.646 |
| 1048576 B | 3 | 348.425 | 828.288 | 2465.734 |

288 timed and 72 warmup exchanges completed without error. Environment Python 3.13.5, Linux x86_64, generic disposable execution context. No hardware inventory, CPU pinning, isolated resource allocation or cross-host measurements. Do not generalize these observations to other hardware or infer a production SLA. [Raw timing evidence](../validation/evidence/ipc-benchmark.json), [Figure 26](../diagrams/26.md), [fixture](../examples/benchmark/README.md).

## 15.5 Communication optimization

From Chapter 1, a fixed-workload parallel configuration must save more compute time than it adds in nonoverlapped coordination. Compare independent replicas and data locality before collective execution; Chapter 2 ring costs and Chapter 10 pipeline utilization are analytical scenarios, not measured speedups. Measure serialization, queue, copy, transfer, collective and durable-commit costs separately where instrumentation permits, but do not sum overlapping spans as if sequential. Coarse batching can reduce startup overhead while increasing interactive latency. Compression can trade CPU time and quality for bytes. Compare single versus multiple streams, both directions, before tuning buffers or MTU; preserve required IPv6 control and security policies. Use actual payload goodput, not advertised link speed.

## 15.6 Build progression

Follow [benchmark runbook](../examples/benchmark/README.md): offline microbenchmark, then controlled approved path tests, authenticated synthetic service, one model replica, replicated and partitioned workloads, and recovery. Capture actual metrics and logs using [visual walkthrough](../walkthrough/README.md). Record runtime/image/model pins and authorization before execution. [Acceptance](../validation/performance-acceptance.md) distinguishes the verified fixture from network, Docker, Kubernetes and AI workload tests that remain unrun.

**Related figures:** [Figure 14](../diagrams/14.md) · [Figure 15](../diagrams/15.md) · [Figure 20](../diagrams/20.md) · [Figure 21](../diagrams/21.md) · [Figure 22](../diagrams/22.md)

---

[Previous: 14](./14-zero-trust-access.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 16](./16-multisite-recovery.md)
