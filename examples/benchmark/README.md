# Reproducible benchmark harness

## Observed disposable same-host fixture

From repository root:

```sh
python3 examples/benchmark/bench.py > ipc-benchmark.json
```

Use Python 3.13.5 for the observed reference; no third-party dependencies. The original command ran from a disposable fixture directory, exit 0. Output includes source SHA-256, ordered raw samples, environment class, seed and summaries. On an error the script exits nonzero; retain stderr and exit status, do not interpret partial output as successful evidence. Eight warmups and 32 timed observations per trial; three trials for each of three payloads. A timeout applies to individual socket operations; an external bounded job timeout is still required for future integration. Compare output bytes, then compare distributions, not exact elapsed values. [Recorded output](../../validation/evidence/ipc-benchmark.json). No network listener.

## Authorized network and service benchmark preparation

1. Complete network and [access acceptance](../../validation/access-control-acceptance.md), approve scope, endpoints, duration/rate, test window and stop criteria. Select exact iperf3 release and package hashes. Follow [ESnet invocation reference](https://github.com/esnet/iperf/blob/master/docs/invoking.rst), with explicit bound endpoints, single/multiple streams and forward/reverse profiles, JSON export and approved bounded rates/durations. No public listener or unrestricted WAN test. Record both endpoint CPU, MTU and route. Do not expose control ports to other tenants.
2. Verify one authenticated synthetic job via the MCP/dispatcher/worker/artifact pipeline only after service acceptance. Record per-request spans, failure status and durable result check. Define workload and deadline before trials.
3. Use Chapter 9 inference benchmark contract with approved immutable runtime/model and quality threshold. Compare one replica against multiple replicas at matched offered load; repeat for tensor/pipeline modes only on accepted accelerator and network topology. Freeze model and decoding parameters.
4. Capture actual Docker resource view, Kubernetes pod/node metrics (only when an approved metrics provider is installed), approved profiler trace, raw request/quality results and failure/restore records. Do not confuse sampled resource metrics with per-request peak memory. See [walkthrough](../../walkthrough/README.md). No metrics provider or monitoring stack selected in this pass.

## Run record

Keep run ID, UTC time, source and config hashes, software/image/model identities, OS and hardware class, workload ID, arrival schedule, warmup and sample counts, trial order, raw metric unit, output correctness, failures, resource limits, authorization and reviewer. Real infrastructure identifiers and credentials stay in restricted records. [Acceptance](../../validation/performance-acceptance.md).
