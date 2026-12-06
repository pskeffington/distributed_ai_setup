# Inference acceptance — DAI-04.01

| ID | Case | Status |
|---|---|---|
| I01 | Ideal weight and KV bytes, head count, block rounding | PASS — analytical assertions |
| I02 | Ideal capacity, insufficient memory, invalid configuration | PASS — analytical assertions |
| I03 | TPOT calculation and one-token undefined case | PASS — analytical assertions |
| I04 | Runtime/model/tokenizer identity, hashes, license, advisories | NOT RUN |
| I05 | Hardware/driver compatibility and model load | NOT RUN |
| I06 | Bounded authenticated request and denied unauthorized access | NOT RUN |
| I07 | Quality comparison under identical task and decoding contract | NOT RUN |
| I08 | Warm/cold memory peaks, context bounds and OOM behavior | NOT RUN |
| I09 | Repeated offered-load sweep, TTFT, TPOT, ITL and failure rate | NOT RUN |
| I10 | Single versus multiple replicas at matched workload | NOT RUN |
| I11 | Quantization quality and resource tradeoff | NOT RUN |
| I12 | Failure/cancellation, revocation and cache/tenant isolation | NOT RUN |

The 14 assertions are arithmetic/validation checks only, grouped into I01–I03. No model output correctness, serving latency, memory use or capacity was observed. Preserve test configuration, exact runtime/model hashes, hardware and driver, independent run IDs, raw outputs and measurements before acceptance.
