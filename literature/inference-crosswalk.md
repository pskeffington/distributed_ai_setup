# DAI-04.01 — Inference evidence crosswalk

Checked 2026-12-06. The PagedAttention arXiv v1 pages 4–7 were visually inspected; preprint pagination is not proceedings pagination. Other new papers are abstract-level anchors. Rolling documentation is not a release pin. No correction/retraction clearance or independent reproduction is asserted.

| ID | Work | Version/type | URI | Locator | Scope |
|---|---|---|---|---|---|
| LIT-011 | Kwon et al. (2023), Efficient Memory Management for Large Language Model Serving with PagedAttention | SOSP pp. 611–626; DOI 10.1145/3600006.3613165; arXiv v1 copy separately inspected | https://arxiv.org/pdf/2309.06180v1 | PDF/printed preprint pp. 4–7: §3, §4.1–4.4, Figs. 5–8 | Per-token KV example; block mapping, allocation and copy-on-write; no benchmark replication |
| LIT-015 | Yu et al. (2022), Orca: A Distributed Serving System for Transformer-Based Generative Models | OSDI 22, 521–538 | https://www.usenix.org/conference/osdi22/presentation/yu | Official abstract | Iteration-level scheduling and selective batching; full-text method audit pending |
| LIT-016 | Zhong et al. (2024), DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving | OSDI 24, 193–210 | https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin | Official abstract | Phase separation and bandwidth-aware placement; results specific to evaluated settings |
| LIT-017 | Lin et al. (2024), AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration | MLSys 6, proceedings | https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html | Official abstract | Activation-informed weight-only quantization; no equivalence to cache quantization |
| DOC-044 | vLLM Benchmark CLI | Rolling stable documentation | https://docs.vllm.ai/en/stable/benchmarking/cli/ | Understanding the Latency Metrics | Client TTFT, ITL and TPOT differ; confirm release-specific definitions |
| DOC-045 | vLLM Using Docker | Rolling stable documentation | https://docs.vllm.ai/en/stable/deployment/docker/ | Pre-built images; Build image from source | Hardware-specific image and build procedure; examples require security review |
| DOC-046 | vLLM Performance Dashboard | Rolling stable documentation | https://docs.vllm.ai/en/stable/benchmarking/dashboard/ | Continuous Benchmarking | Upstream performance reports are contextual examples, not project results |

| Claim ID | Section | Sources | Classification |
|---|---|---|---|
| INF-01 | 09 §9.1 | LIT-004,015,016 | Conceptual alternatives: replication, iteration scheduling, disaggregation |
| INF-02 | 09 §9.2 | LIT-011 preprint p.4 §3 | Source example: 2 × 5120 × 40 × 2 = 819200 bytes/token (800 KiB) |
| INF-03 | 09 §9.2 | LIT-011 preprint pp.5–7 §4.1–4.4 | Fixed token blocks and noncontiguous mapping; sharing/copy-on-write |
| INF-04 | 09 §9.2 | LIT-011 | Guide-derived general KV sizing and ideal ceiling, not source equation |
| INF-05 | 09 §9.3 | LIT-017 | Weight-only quantization; quality and speed need measurement |
| INF-06 | 09 §9.4 | LIT-016,DOC-044 | Phase latency, goodput and metric definitions |
| INF-07 | 09 §9.5 | DOC-045,046 | Upstream setup and visual benchmark references; no local execution |

LIT-011 proceedings identity: https://doi.org/10.1145/3600006.3613165. Preprint v1 identifier: https://arxiv.org/abs/2309.06180v1. Independent registry/correction checks and full-paper audit for Orca, DistServe and AWQ remain open. Preserve the earlier [foundations crosswalk](crosswalk.md) as a historical record.
