# DAI-LIT-XW-01 — Claim-to-source crosswalk

Date: 2026-12-06. Baseline f732ce070e30053326b8860817ebcc2f6d3f875f. Scope: all 12 existing LIT IDs; drafted chapters 01–03 and planned chapter anchors. Preserve the historical [matrix](matrix.md); this ledger supersedes its status labels for this pass. PAGE means cited passages inspected visually, not full-paper replication. ABSTRACT means scope only; exact printed/PDF pages are null until inspected. No blanket correction/retraction clearance, independent registry audit, systematic literature-search claim or deployment validation. No PDFs copied.

## Source inventory (12 unique records)

| ID | Work | Version / type | Inspected source | Depth | Locator | Chapters | Support | Boundary |
|---|---|---|---|---|---|---|---|---|
| LIT-001 | Moritz et al. (2018), Ray | Proceedings | https://www.usenix.org/conference/osdi18/presentation/moritz | ABSTRACT | Publisher abstract | 01,03,06–08 | Tasks/actors, distributed scheduling, fault-tolerant control store | Current Ray compatibility and exact runtime semantics pending |
| LIT-002 | McMahan et al. (2017), Communication-Efficient Learning of Deep Networks from Decentralized Data | Proceedings | https://proceedings.mlr.press/v54/mcmahan17a.html | ABSTRACT | Publisher abstract | 01,11 | Local updates aggregated by iterative model averaging | FedAvg equations, non-IID evaluation and privacy audit pending |
| LIT-003 | Shoeybi et al. (2019/2020), Megatron-LM | Preprint v4, 2020-03-13 | https://arxiv.org/abs/1909.08053v4 | ABSTRACT | arXiv abstract and revision history | 01,10 | Intra-layer model partitioning for transformer training | No proceedings DOI asserted; hardware requirements and methods pending |
| LIT-004 | Borzunov et al. (2023), Distributed Inference and Fine-tuning of Large Language Models Over The Internet | Proceedings | https://proceedings.neurips.cc/paper_files/paper/2023/hash/28bf1419b9a1f908c15f6195f58cb865-Abstract.html | ABSTRACT | Publisher abstract; DOI 10.52202/075280-0540 as listed by proceedings | 01,08,09,16 | Heterogeneous geographically distributed inference and disconnect handling | Full method and benchmark limits pending; DOI registry not independently checked |
| LIT-005 | Rose et al. (2020), Zero Trust Architecture | NIST final guidance | https://csrc.nist.gov/pubs/sp/800/207/final | ABSTRACT | Official publication record; DOI 10.6028/NIST.SP.800-207 | 04,05,12–14,16,18 | Explicit authorization rather than implicit location-based trust | Tenet and control mapping pending; guidance is not empirical validation |
| LIT-006 | Amdahl (1967), Validity of the single processor approach | Proceedings copy | https://www.cs.cmu.edu/~18742/papers/Amdahl1967.pdf | PAGE | Printed p.483 / PDF 1, Introduction | 01,15 | Sequential work limits speedup | Historical statistics not modern measurements; normalized equation located in LIT-007 |
| LIT-007 | Gustafson (1988), Reevaluating Amdahl's law | Journal technical note | https://jeewhanchoi.github.io/uocis531f23/Gustafson.pdf | PAGE | Printed pp.532–533 / PDF 1–2; unnumbered equations, Fig.2 and reference 1 | 01,15 | Fixed and scaled workload speedup | Different serial-fraction denominators; linear scaling is an approximation |
| LIT-008 | Culler et al. (1993), LogP | Report copy of work associated with proceedings | https://www.cs.cornell.edu/tve/papers-ucb/ppopp93.pdf | PAGE | Report p.5 / PDF 5, section 3 | 01,02,10,15 | L, o, g, P; finite capacity and asynchronous communication | Report pagination differs from conference citation; upper latency bound excludes stalls |
| LIT-009 | Patarasuk & Yuan (2009), Bandwidth optimal all-reduce algorithms for clusters of workstations | Journal article copy | https://gwern.net/doc/ai/scaling/hardware/2009-patarasuk.pdf | PAGE | Printed pp.118–120 / PDF 2–4, sections 2.1–2.2, Lemmas 3–5, section 4.1 and Fig.1 | 02,10,15 | Linear bulk transfer model, conditional lower bound and ring reduce-scatter | Independent uncompressed items; minimum communication unit is an item; no startup or reduction compute in model |
| LIT-010 | Lamport (1978), Time, clocks, and the ordering of events in a distributed system | Journal author-hosted copy | https://lamport.org/pubs/time-clocks.pdf | PAGE | Printed pp.559–561 / PDF 2–4, Definition, Clock Condition, IR1/IR2, total ordering | 03,07,13,16,18 | Causal ordering and logical counters | Does not confer consensus, physical time or arbitrary side-effect guarantees |
| LIT-011 | Kwon et al. (2023), Efficient Memory Management for Large Language Model Serving with PagedAttention | Proceedings | https://doi.org/10.1145/3600006.3613165 | ABSTRACT | Publisher abstract, SOSP 611–626 | 09,15 | KV-cache paging and sharing for serving | Full method and accelerator-specific benchmark crosswalk pending |
| LIT-012 | Ongaro & Ousterhout (2014), In Search of an Understandable Consensus Algorithm | Proceedings plus separately identified extended version | https://raft.github.io/raft.pdf | PAGE | Extended version printed p.13 / PDF 13, section 8; proceedings abstract https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro | 03,07,16 | Replicated log and client retries with unique command IDs and cached responses | Extended pagination is not proceedings pagination; application effect idempotency still separate |

## Claim ledger (22 unique claims)

| Claim ID | Guide locator | LIT IDs | Source locator | Relationship | Claim | Limit / acceptance |
|---|---|---|---|---|---|---|
| CW-001 | 01 introduction | LIT-001 | Abstract | Direct conceptual support | Tasks and actors can share an execution engine | No current platform claim |
| CW-002 | 01 introduction | LIT-002 | Abstract | Direct conceptual support | Federated local model updates and aggregation | Privacy not established |
| CW-003 | 01 introduction | LIT-003 | Abstract v4 | Direct conceptual support | Intra-layer transformer partitioning | No heterogeneous WAN validation |
| CW-004 | 01 introduction | LIT-004 | Abstract | Direct conceptual support | Distributed inference with heterogeneous devices and failures | Specialized approach only |
| CW-005 | 01 §1.2 / Fig.14 | LIT-006 | p.483 Introduction | Conceptual ancestry | Serial overhead limits speedup | No claim of verbatim normalized equation |
| CW-006 | 01 §1.2 / Fig.14 | LIT-007 | p.532 unnumbered equation | Normalized source equation | S_A(N)=1/(s_1+(1-s_1)/N) | Fixed workload, comparable processors, ideal partition |
| CW-007 | 01 §1.2 | LIT-007 | p.533 unnumbered equation, Fig.2b | Normalized source equation | S_G(N)=s_N+N(1-s_N) | Serial fraction measured on parallel runtime |
| CW-008 | 01 §1.3 | LIT-007 | pp.532–533 | Guide-derived extension | T_N=T_1/S_A+C_N; break-even C_N<T_1(1-s_1)(1-1/N) | Nonoverlapped overhead, fixed workload |
| CW-009 | 02 §2.1 | LIT-008 | Report p.5 section 3 | Source definition | L,o,g measured in processor cycles; P count; ceil(L/g) in-flight messages | Latency bound excludes stalls; small messages |
| CW-010 | 01 §1.1 / 02 §2.2 | LIT-009 | p.118 section 2.2 | Source equation + guide extension | Source T(m)=beta*m; guide T(B)=alpha+B/R | Startup extension is not LogP or a source equation |
| CW-011 | 02 §2.3 | LIT-009 | pp.119–120 Lemmas 3–5 | Conditional lower bound | At least T(ceil(2(N-1)X/N)*itemsize) | Independent uncompressed items, item granularity and linear communication model |
| CW-012 | 02 §2.3 / Fig.15 | LIT-009 | p.120 section 4.1 Fig.1 | Guide-derived extension | V=2(P-1)B/P; T_ring=2(P-1)alpha+V/R | Equal chunks, simultaneous full-duplex exchanges and sequential rounds; no measured timings |
| CW-013 | 03 §3.1 / Fig.16 | LIT-010 | p.559 Definition | Source definition | Happened-before generated by process and message order plus transitivity | Concurrency is absence of ordering in either direction |
| CW-014 | 03 §3.1 / Fig.16 | LIT-010 | p.560 Clock Condition, IR1/IR2 | Source condition / guide implementation | a→b implies C(a)<C(b); integer receive update max(local,received)+1 | Converse false; restart causal continuity must be preserved |
| CW-015 | 03 §3.1 | LIT-010 | pp.560–561 Ordering the Events Totally | Source ordering | Counter plus stable process ordering extends happened-before | Not unique, not a consensus protocol |
| CW-016 | 03 §3.2 / JOB-03 | LIT-012 | Extended p.13 section 8 | Conceptual support | Committed command may repeat after response loss; unique IDs and stored replies mitigate | Replicated state-machine command semantics, not arbitrary external effects |
| CW-017 | 03 §3.2 / Fig.07 | LIT-010,LIT-012 | p.560; extended p.13 section 8 | Guide design (not sourced guarantee) | Transactional outbox, leases, fencing, artifact commits and reconciliation | Database/broker implementation evidence and fault injection required |
| CW-018 | 04,05,14 planned | LIT-005 | Official abstract | Planned design anchor | Authorization and network-location independence | Pin vendor configs and validate policy |
| CW-019 | 09 planned | LIT-011 | Publisher abstract | Planned design anchor | Paged KV-cache management | Check method, workload and hardware before performance claims |
| CW-020 | 01 §1.2 | LIT-006,LIT-007 | LIT-007 p.533 reference 1 | Explicit citation | Gustafson references Amdahl (1967) | Only direct historical edge verified in this pass |
| CW-021 | 03 §3.1 / Fig.16 | LIT-010 | pp.559–560 | Guide-derived finite example | Eight events and 14 reachable ordered pairs | Not general proof or deployment evidence |
| CW-022 | 02 §2.4 / 03 §3.3 | NONE | Not applicable | Guide engineering decision | Independent jobs first; 11 specified ordering/failure tests | Requires actual comparative tests and operator authorization |

## Reconciliation and gaps

- LogP: distinguish report section 3 pagination from proceedings DOI; qualify L as excluding stalls.
- All-reduce: add missing Lemma 4 assumptions (p.119), separate conditional minimum from startup-augmented ring model. The source uses no compression and independent items, with one item as minimum communication unit. Do not interpret the lower bound as a guaranteed WAN runtime.
- Logical clock restart: a new incarnation ID alone does not preserve a causal edge across restart. Restore durable clock lower bound or explicitly propagate a predecessor clock before processing causally dependent events.
- Raft: section 8 of extended version advances LIT-012 beyond abstract; client-level deduplication is not a proof of exactly-once arbitrary external effects. No new consensus protocol selected.
- LIT-003: version 4 pinned to March 2020, initial preprint 2019. LIT-004: proceedings DOI recorded as publisher-listed, independent registry pending. Preserve prior DOI metadata pending registry/correction checks.
- Chapter 03 counts ORD-01 and JOB-01 through JOB-10, i.e. eleven specified, zero executed fault-injection tests. A finite mathematical trace was checked separately.
- Next: source-page audits of Ray, FedAvg, Megatron, Petals, NIST SP 800-207 and PagedAttention when their chapters are authored. Add versioned primary vendor/standard sources for DAI-02.01, then database and broker documentation for CW-017. Independently check registry/correction status and technical review prior to release.

## Checks

All 12 source IDs retained; 22 unique claim IDs; each claim references an existing ID or explicit NONE for a guide design. Six PAGE records and six ABSTRACT records. ID coverage and arithmetic checks executed in JavaScript during this pass. No independent reviewer or field test executed. See [chapter register](../planning/chapter-register.md).

ED-PASS-04: [primary-source review](primary-source-review-04.md) updates LIT-005 to inspected page-level guidance, confirms selected bibliographic metadata, and reconciles Chapter 01 section locators. The original PAGE/ABSTRACT counts above describe the earlier pass, not current cumulative depth.
