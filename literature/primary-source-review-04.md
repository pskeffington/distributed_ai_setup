# ED-PASS-04 — Primary-source and equation provenance review

Baseline: 7f8efcca877f10c49a3d7f567b96d5de16608dc5e6a72cf2791f7c76bcf652a0. Review date: 2026-12-06. This is a scoped author-side review, not an independent literature certification. Stable source IDs and earlier inspection records are retained.

## Rechecked identities and evidence

| ID | Publication identity | Rechecked records | Result and limit |
|---|---|---|---|
| LIT-004 | Borzunov et al. (2023), Distributed Inference and Fine-tuning of Large Language Models Over The Internet, NeurIPS 36, pp. 12312–12331 | [Proceedings abstract](https://proceedings.neurips.cc/paper_files/paper/2023/hash/28bf1419b9a1f908c15f6195f58cb865-Abstract.html); [proceedings distributor](https://www.proceedings.com/075280-0540.html); [DBLP conference record via author index](https://dblp.org/pid/329/4480.html); [separate preprint record](https://dblp.org/rec/journals/corr/abs-2312-08361.html) | Proceedings DOI 10.52202/075280-0540 agrees across publisher/distributor; preprint DOI 10.48550/ARXIV.2312.08361 is distinct. Independent Crossref query inaccessible. Abstract-level method support only. |
| LIT-005 | Rose, Borchert, Mitchell & Connelly (2020), Zero Trust Architecture, NIST SP 800-207 | [Official final record](https://csrc.nist.gov/pubs/sp/800/207/final); [NIST publication record](https://www.nist.gov/publications/zero-trust-architecture); [original PDF](https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.800-207.pdf) | DOI 10.6028/NIST.SP.800-207; August 2020 final. Upgraded from abstract to visually inspected printed pp. 6–7 and 9–10 (PDF pp. 15–16 and 18–19). |
| LIT-007 | Gustafson (1988), Reevaluating Amdahl's law, CACM 31(5), 532–533 | [ACM](https://doi.org/10.1145/42411.42415); [bibliographic record](https://refs.drheap.org/gustafson1988reevaluating/) | DOI and pagination agree; publisher reference list confirms citation to Amdahl. Equation locators retained from earlier page inspection, not newly inspected here. |
| LIT-008 | Culler et al. (1993), LogP: Towards a Realistic Model of Parallel Computation, PPoPP, 1–12 | [ACM record](https://doi.org/10.1145/155332.155333); [DBLP conference listing](https://dblp.org/db/conf/ppopp/ppopp93.html) | ACM response identifies SIGPLAN Notices 28(7), 1–12, DOI 10.1145/173284.155333. Preserve distinct proceedings/SIGPLAN identifiers; independent registry requests failed. Earlier report p. 5 locator is not proceedings pagination. |
| LIT-010 | Lamport (1978), Time, Clocks, and the Ordering of Events in a Distributed System, CACM 21(7), 558–565 | [Author copy](https://lamport.org/pubs/time-clocks.pdf); [University of Bologna bibliographic record](https://apice.unibo.it/bin/view/Publication/LamportAcmcomm21); [bibliographic record](https://refs.drheap.org/lamport1978time/) | Original article DOI 10.1145/359545.359563 confirmed by bibliographic records. Prior page-level locators retained; author-copy text not newly visually inspected in this pass. |
| LIT-020 | Li et al. (2020), Federated Optimization in Heterogeneous Networks, MLSys 2 | [Proceedings HTML](https://proceedings.mlsys.org/paper/2020/hash/1f5fe83998a09396ebe6477d9475ba0c-Abstract.html); [original PDF](https://proceedings.mlsys.org/paper/2020/file/1f5fe83998a09396ebe6477d9475ba0c-Paper.pdf) | PDF pp. 1 and 4 visually rechecked. Abstract discrepancy persists; Eq. 2 and Algorithms 1–2 verified. No DOI newly asserted. |

## Page-level claims

| Claim | Source and locator | Guide relationship |
|---|---|---|
| ZT-01 | LIT-005 §2.1, printed pp. 6–7 / PDF 15–16, tenets 1–7 | Resource-oriented authorization, protected communications, scoped sessions, dynamic access policy, device posture, reevaluation and telemetry inform Chapter 14. Specific grant periods, role names, fail-closed behavior and recovery procedures are guide choices, not prescribed configurations. |
| ZT-02 | LIT-005 §3, printed pp. 9–10 / PDF 18–19, Fig. 2 and component definitions | Policy engine decides; policy administrator acts on decisions; enforcement point controls resource connections. Chapter 14 and Fig. 25 are conceptual mappings, not reproduction or compliance proof. |
| FP-01 | LIT-020 PDF p. 4, §3.2 Eq. 2 and Definition 2 | Local proximal objective is F_k(w) + (mu/2)||w-w_t||². Nonnegative proximal strength; setting mu=0 removes the proximal term, not every distinction between algorithms. |
| FP-02 | LIT-020 PDF p. 4, Algorithms 1–2 | Source samples K clients with probabilities p_k and averages selected models with factor 1/K. The guide's accepted-cohort sample-weighted aggregation is a separate rule. |
| FP-03 | LIT-020 PDF p. 1 abstract versus proceedings HTML abstract | PDF reports 22%; HTML reports 18.8% mean improvement in absolute test accuracy. No verified explanation for discrepancy; neither value is admitted as a guide performance estimate. |

## Current provenance reconciliation

- Chapter 01 section numbering changed in ED-PASS-02. CW-005, CW-006, CW-007 and CW-020 now refer to §1.2; CW-008 to §1.3; CW-010 to §1.1 / Chapter 02 §2.2.
- LIT-002, LIT-003 and LIT-011 earlier abstract entries are historical. Their page-level upgrades reside in the federated, parallelism and inference crosswalks respectively; no new page inspection is asserted for these three.
- LIT-005 is guidance, not an empirical study. The original NIST logical components are technology-neutral and do not certify the proposed service policies.

## Remaining checks

Independent registry and correction/retraction verification remain open. Crossref requests for the NeurIPS and two LogP identifiers were inaccessible. The remaining 17 LIT identities, all 83 DOC, 14 STD and 2 VIS records, complete external URL sweep, additional source-page and mathematical audits remain outside this pass. No PDFs copied, no benchmark reproduced, no release gate closed.
