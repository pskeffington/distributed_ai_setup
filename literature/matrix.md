# Literature matrix — LIT-00

Source identity and abstract checked against official proceedings, NIST, or arXiv on 2026-12-06. Full-text page/equation locators, independent registry and correction checks pending. Do not cite unverified claims as settled or transfer published benchmark numbers to the reference deployment. Older foundational literature deliberately retained. No systematic search claim.

| ID | Publication / type | Source | Anchor | Supported scope | Limitation |
|---|---|---|---|---|---|
| LIT-001 | Moritz et al. (2018), Ray: A Distributed Framework for Emerging AI Applications. OSDI 18, 561–577; proceedings | https://www.usenix.org/conference/osdi18/presentation/moritz | Abstract | Unified task and actor computations, distributed scheduling and fault-tolerant control state | Original evaluation does not establish current platform support or reference deployment performance |
| LIT-002 | McMahan et al. (2017), Communication-Efficient Learning of Deep Networks from Decentralized Data. AISTATS, PMLR 54, 1273–1282; proceedings | https://proceedings.mlr.press/v54/mcmahan17a.html | Abstract | Local training and iterative model averaging under decentralized data | Not a privacy guarantee; workload and assumptions matter |
| LIT-003 | Shoeybi et al. (2019), Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism; preprint | https://arxiv.org/abs/1909.08053 | Abstract | Intra-layer model parallel approach in transformer training | Evaluated GPU environment not a heterogeneous WAN mesh |
| LIT-004 | Borzunov et al. (2023), Distributed Inference and Fine-tuning of Large Language Models Over The Internet. NeurIPS 36; proceedings | https://proceedings.neurips.cc/paper_files/paper/2023/hash/28bf1419b9a1f908c15f6195f58cb865-Abstract.html | Abstract | Petals, heterogeneous device partitioning and fault-tolerant inference | Specialized algorithms; no evidence that arbitrary models or reference deployment links meet same performance |
| LIT-005 | Rose, Borchert, Mitchell & Connelly (2020), Zero Trust Architecture. NIST SP 800-207; final guidance | https://doi.org/10.6028/NIST.SP.800-207 | NIST abstract | No implicit trust based on network location; explicit authentication and authorization | Guidance, not a certification or proof of implementation |

## Next source queues

Foundations: Amdahl/Gustafson, latency-bandwidth models, scheduling and consistency; verify primary bibliographic records and equations. Orchestration: Borg, Kubernetes and Ray; distinguish research from current vendor support. Network: relevant IETF standards, UniFi and Tailscale official docs, topology/transport measurement. Inference: recent serving research, quantization, continuous batching, pipeline and tensor communication, heterogeneous execution. Federated learning: privacy threat models, aggregation, non-IID evaluation. Security: NIST, Kubernetes and supply-chain guidance. Search contemporary 2021–2026 literature alongside foundational sources; record search date, query, inclusion criteria and exclusions.

## DAI-01.01 — scaling foundations (2026-12-06)

| ID | Primary source | DOI | Verified locator | Scope |
|---|---|---|---|---|
| LIT-006 | Amdahl, G. M. (1967). Validity of the single processor approach to achieving large scale computing capabilities. AFIPS, 483–485. | https://doi.org/10.1145/1465482.1465560 | Printed p. 483, Introduction, sequential housekeeping discussion; PDF page 1 visually checked | Conceptual serial bottleneck; historical workload estimates not transferable |
| LIT-007 | Gustafson, J. L. (1988). Reevaluating Amdahl's law. Communications of the ACM, 31(5), 532–533. | https://doi.org/10.1145/42411.42415 | Printed p. 532 unnumbered speedup equation; p. 533 unnumbered scaled-speedup equation and Fig. 2a,b; PDF pages 1–2 visually checked | Fixed versus scaled workload, explicit citation of Amdahl |

Publisher records and independent metadata checked: https://dblp.org/rec/conf/afips/Amdahl67.html and https://refs.drheap.org/gustafson1988reevaluating/. Original page copies inspected: https://www.cs.cmu.edu/~18742/papers/Amdahl1967.pdf and https://jeewhanchoi.github.io/uocis531f23/Gustafson.pdf. Correction/retraction status not independently established. No PDFs redistributed.

## Roadmap research queue (2026-12-06)

| ID | Publication / type | Publisher identifier | Scope | Verification |
|---|---|---|---|---|
| LIT-008 | Culler, Karp, Patterson, Sahay, Schauser, Santos, Subramonian & von Eicken (1993). LogP: towards a realistic model of parallel computation. PPoPP, 1–12. | https://doi.org/10.1145/155332.155333 | Communication cost model | Publisher identity checked; alternate SIGPLAN DOI 10.1145/173284.155333; exact definitions and locator pending |
| LIT-009 | Patarasuk & Yuan (2009). Bandwidth optimal all-reduce algorithms for clusters of workstations. JPDC 69(2), 117–124. | https://doi.org/10.1016/j.jpdc.2008.09.002 | Ring-based all-reduce under stated reduction assumptions | Publisher abstract checked; equations, topology assumptions and experiments pending |
| LIT-010 | Lamport (1978). Time, clocks, and the ordering of events in a distributed system. CACM 21(7), 558–565. | https://doi.org/10.1145/359545.359563 | Event ordering and logical clocks | Bibliographic records and author abstract checked; full-text locator pending |
| LIT-011 | Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. SOSP, 611–626. | https://doi.org/10.1145/3600006.3613165 | KV cache management and serving throughput | Publisher abstract checked; full method and benchmark crosswalk pending |

These four records are candidates for chapter-level claim verification; no independent replication or correction-status verification performed. Preserve foundational sources alongside contemporary research. Do not infer that the cited implementations support the proposed Mac/Linux/UniFi deployment.

## DAI-01.02 source-page verification

- LIT-008: https://www.cs.cornell.edu/tve/papers-ucb/ppopp93.pdf — author report copy, section 3, printed/PDF p.5 visually checked; L/o/g/P and finite-capacity assumptions. Proceedings DOI remains as recorded; report pagination is not proceedings pagination.
- LIT-009: https://gwern.net/doc/ai/scaling/hardware/2009-patarasuk.pdf — journal pp.118 (PDF 2, section 2.2) and 120 (PDF 4, Lemma 5 and section 4.1/Fig.1) visually inspected; source linear model and conditional bound. Publisher https://doi.org/10.1016/j.jpdc.2008.09.002. Guide ring startup extension explicitly derived, not extracted. Independent correction-status and mathematical review pending.

## DAI-01.03 — ordering and replicated state (2026-12-06)

- LIT-010: Lamport, L. (1978). Time, clocks, and the ordering of events in a distributed system. Communications of the ACM, 21(7), 558–565. https://doi.org/10.1145/359545.359563. Author PDF https://lamport.org/pubs/time-clocks.pdf, printed pp. 559–561 (PDF pages 2–4 visually inspected): partial-order definition, Clock Condition, IR1/IR2, total-order tie break. DOI identity cross-check https://refs.drheap.org/lamport1978time/. Source supports ordering only, not the proposed job-state protocol. Correction-status and independent review pending.
- LIT-012: Ongaro, D., & Ousterhout, J. (2014). In search of an understandable consensus algorithm. USENIX ATC 14, 305–319. https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro. Official proceedings identity and abstract checked: replicated log, election, replication and safety; full-text locators pending. No DOI asserted. Not evidence of deployed consensus or exactly-once application effects.

## DAI-LIT-XW-01 reconciliation

See [current claim-to-source crosswalk](crosswalk.md) for per-record verification status, page locators and chapter mapping. LIT-003 v4 dated 2020-03-13; LIT-004 proceedings lists DOI 10.52202/075280-0540 (independent registry pending); LIT-009 Lemma 4 p.119/PDF 3 visually checked; LIT-012 extended version section 8 p.13/PDF 13 visually checked, distinct from USENIX proceedings pagination. Earlier queue labels are historical, not current status. Correction/retraction checks remain open.

## DAI-02.01 network sources

See [network standards and implementation crosswalk](network-crosswalk.md) for LIT-013, STD-001–002 and DOC-001–012. Research abstract, RFCs and implementation documentation are separately classified. Release-specific validation pending.

## DAI-03.01 orchestration sources

See [orchestration crosswalk](orchestration-crosswalk.md): LIT-014 (Borg abstract), DOC-013–021 (release, asset hashes and official implementation documentation). Source-level review only; no cluster deployment evidence.

## DAI-03.02 implementation and visual sources

[Messaging and setup crosswalk](messaging-crosswalk.md) adds DOC-022–038 and VIS-001–002. These are implementation/visual sources, not additional scientific research papers. Runtime evidence remains pending.

## DAI-03.03 worker and identity sources

[Worker crosswalk](worker-crosswalk.md): STD-003–004 and DOC-039–043. Two RFCs and five implementation references. Distinguish standards, candidate runtime documentation and observed offline fixture results.

## DAI-04.01 inference sources

[Inference evidence crosswalk](inference-crosswalk.md) upgrades LIT-011 to inspected preprint pp.4–7, adds LIT-015–017 and DOC-044–046. The preprint and proceedings identifiers are retained separately. No published benchmark is represented as reproduced.

## DAI-04.02 parallelism sources

[Parallelism crosswalk](parallelism-crosswalk.md) upgrades LIT-003 to arXiv v4 PDF pages 4–5, adds LIT-018 (GPipe original pp.3–4), LIT-019 (publisher identity/abstract, DOI and DBLP), and DOC-047–051. No paper benchmark reproduced.

## DAI-04.03 federated sources

[Federated crosswalk](federated-crosswalk.md) upgrades LIT-002 to inspected source pages, adds LIT-020–022, STD-005 and DOC-052. Records unresolved abstract/PDF discrepancy and distinctions between source algorithms and the guide's accepted-cohort fixture.

## DAI-05.01 MCP sources

[MCP evidence crosswalk](mcp-crosswalk.md) adds DOC-053–061, nine official protocol and tooling references. Modern revision 2026-07-28 is the design target, not a tested SDK pin. No new scientific papers.

## DAI-05.02 storage sources

[Storage crosswalk](storage-crosswalk.md) adds STD-006–007 and DOC-062–069, ten official standards/implementation records. No new research papers; no actual backend performance or PITR claim.

## DAI-05.03 access control

[Access control crosswalk](access-control-crosswalk.md) retains LIT-005 at abstract level and adds STD-008,DOC-070–074. Guide-derived role and grant policy is separately identified.

## DAI-06.01 benchmark sources

[Performance crosswalk](performance-crosswalk.md) adds STD-009–010 and DOC-075–077. Same-host measurements are distinct from network and model benchmarks.

## DAI-07.01 recovery sources

[Recovery crosswalk](recovery-crosswalk.md): LIT-023, STD-011 and DOC-078–080. Publisher access and correction audit limits documented.

## DAI-06.02 reference build sources

[Reference integration crosswalk](reference-build-crosswalk.md) adds DOC-081–082 and rechecks DOC-016. No new scientific papers or runtime conformance claims.

## DAI-08.01 operations sources

[Operations crosswalk](operations-crosswalk.md) adds STD-012–014 and DOC-083. Scoped inventory reconciled 118 baseline source IDs plus four new records: 23 LIT, 83 DOC, 14 STD and two VIS, totaling 122. Independent identity, correction and exact locator review remains open.

IMP-02 preparation: official Docker Hub candidate tags and OCI descriptor documentation rechecked in [dependency acquisition](../planning/dependency-acquisition.md). No new numbered source records or full manifest hashes asserted.
