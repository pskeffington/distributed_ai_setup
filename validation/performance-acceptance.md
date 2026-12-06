# Performance acceptance — DAI-06.01

| Gate | Evidence | Status |
|---|---|---|
| PERF01 | Two nearest-rank assertions; echo output integrity and positive timing | PASS, executed Python fixture |
| PERF02 | Nine trials, 288 timed records, 72 warmup exchanges; summaries independently recalculated | PASS, same-host fixture |
| PERF03 | Exact reproducible approved runtime/image and hardware inventory | NOT RUN |
| PERF04 | Controlled LAN/routed/overlay throughput, RTT, MTU and contention | NOT RUN |
| PERF05 | Authenticated synthetic service trace and failure capture | NOT RUN |
| PERF06 | Fixed-quality inference load sweep, errors and uncertainty | NOT RUN |
| PERF07 | Multi-worker scaling and collective measurements | NOT RUN |
| PERF08 | Docker/K3s resource measurement and actual screenshots | NOT RUN |
| PERF09 | Recovery, security and independent performance review | NOT RUN |

[Raw evidence](evidence/ipc-benchmark.json). No production threshold or hardware performance guarantee. Source and run scope retained; compare only equivalent workloads.
