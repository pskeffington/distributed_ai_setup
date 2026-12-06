# 9. Distributed inference and model serving

Status: DESIGNED / analytical fixture checked, DAI-04.01. [Inference source crosswalk](../literature/inference-crosswalk.md). No model weights, accelerator or serving runtime executed.

## 9.1 Serving architecture

Start with independent full-model replicas whenever a compatible model fits each worker. Route requests by verified model identity, scope, available capacity and queue age; avoid per-token WAN synchronization. Replication increases potential aggregate capacity, not necessarily single-request speed. Compare against the single-worker baseline from Chapter 1.

Orca (LIT-015, abstract) changes batching at iteration boundaries. PagedAttention (LIT-011) manages variable KV state using blocks. DistServe (LIT-016, abstract) separates prefill and decode on distinct GPUs and considers communication cost. Petals (LIT-004) represents a specialized distributed-model approach. These methods solve different problems. Do not infer compatibility, speedup or hardware requirements from paper titles alone. See [Figure 08](../diagrams/08.md).

## 9.2 Memory sizing

For a dense decoder transformer with uniform layers and full-history key/value caches, use this guide-derived sizing model. Let P be parameter count, b weight bits per parameter, L layers, H_kv key/value heads, d head dimension, q bytes per cache element, T cached tokens per sequence, and B positive block size in tokens.

$$W_{ideal}=\left\lceil Pb/8\right\rceil,\quad k=2LH_{kv}dq,$$

where W is ideal packed weight bytes and k is bytes per cached token across the full model. Distinguish query heads from KV heads for grouped-query or multi-query attention. The factor two accounts for keys and values. LIT-011 preprint p.4 §3 gives an OPT-13B example: 2 × 5120 × 40 × 2 = 819,200 bytes/token = 800 KiB. This is the same arithmetic structure for full-width KV.

For unshared uniform sequences allocated in fixed blocks,

$$K(T)=kB\lceil T/B\rceil,\qquad C_{ideal}=\max(0,\lfloor (M-R-W_{ideal})/K(T)\rfloor),$$

where M is the chosen memory budget and R is reserved workspace/runtime headroom in bytes. This is a ceiling within the simplified budget, not a guaranteed runnable concurrency. Weight scales, padding, unquantized tensors, allocations, activations, CUDA graphs, fragmentation, context policies, cache sharing, offload and architecture-specific attention can change actual capacity. A negative remaining budget signals model nonfit, not a runnable zero-concurrency model. Use measured peak memory and predeclared safety margin; never sum memory of unrelated devices as if it were unified.

LIT-011 preprint pp.5–7 §4.1–4.4 describes noncontiguous block mappings, dynamic allocation and block-level copy-on-write. The simple expression above intentionally excludes prefix sharing and does not implement PagedAttention. Do not expose shared prefix caches across incompatible authorization boundaries.

Illustrative configuration: 8 billion parameters, 32 layers, 8 KV heads, dimension 128, FP16 cache, block 16, 24 GiB budget, 2 GiB reserve. At 4096 cached tokens each sequence uses 512 MiB of ideal KV storage. At four-bit ideal weights, 4,000,000,000 bytes of weights leaves an ideal 36 sequences; at 16-bit weights the ideal ceiling is 14. Neither count is a measured serving configuration. The fixture and [Figure 20](../diagrams/20.md) cover arithmetic checks and scenarios.

## 9.3 Quantization and runtime selection

AWQ (LIT-017, abstract) uses activation information for weight-only quantization. Weight precision is not the same as activation or KV-cache precision. File size, allocated runtime memory and execution speed are separate quantities. Compare compatible quantized and baseline models on fixed tasks with approved quality metrics, recording quantizer, group size, scales, tokenizer, model revision, calibration provenance, backend and hardware. A smaller model file does not establish accuracy preservation or higher tokens/s.

Select native MLX or llama.cpp on supported macOS hardware and a compatible CPU/GPU runtime on Linux. vLLM is a candidate serving runtime for supported configurations; check its exact release, architecture and driver requirements. No single package is assumed to work across all hosts.

## 9.4 Benchmark contract

Record request arrival/send, first token delivery, final token delivery and completion separately on the same monotonic client clock. For N output tokens, define TTFT = first - send; token-delivery span = last - send; TPOT = (last - first)/(N-1) for N>1; otherwise missing. This guide's end-to-end token-delivery metric excludes any later completion notification. ITL measures gaps between streamed events, not necessarily individual tokens when one event contains several tokens (DOC-044). Record the convention and units in exported results.

Aggregate output throughput is successful output tokens divided by the declared observation interval; request throughput is successful requests divided by that interval. Count failures, cancellations and timeouts separately. Define goodput as the number of successful requests meeting predeclared TTFT, TPOT and any correctness requirements divided by elapsed observation time; specify the handling of one-token results before trials. DistServe motivates phase-specific latency objectives, but this guide's goodput definition is explicit and not a verbatim reproduction of its metric.

Use fixed model/tokenizer/decoding parameters and input corpus, stratify prompt and output lengths, record actual token counts, warmup, cache state and arrival pattern, run repeated trials at matched offered load, report p50/p95 TTFT and TPOT, throughput, memory peaks, error counts and uncertainty across independent runs. Open-loop arrival tests and closed-loop concurrency tests answer different questions; identify which was used. Do not report only successful latency while hiding failures. Compare single replica, multiple replicas and only later approved distributed placements. No published benchmark numbers transferred to these scenarios.

## 9.5 Build sequence and validation

Follow [serving preparation](../examples/inference/README.md) and [acceptance protocol](../validation/inference-acceptance.md). Select approved immutable runtime/model identities, verify licenses and hashes, test one bounded request in an isolated environment, record runtime and quality, then run a declared load sweep. Use private authenticated access and scoped artifacts. Compare Docker and native profiles independently. Do not expose unauthenticated model endpoints, use floating container tags, mount arbitrary directories or pass secrets on command lines. Hardware-specific device access, image privileges and Kubernetes resource admission are separate gates. The [visual walkthrough](../walkthrough/README.md) records future serving captures and upstream reference links.

---

[Previous: 08](./08-heterogeneous-workers.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 10](./10-parallelism.md)
