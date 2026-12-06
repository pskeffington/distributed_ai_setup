# DAI-04.03 — Federated learning crosswalk

Reviewed 2026-12-06. PDF pages below are 1-based; printed numbers are not visible in the inspected copies. Source equations and guide-derived variants are separated. No published benchmark reproduced.

| ID | Work | Type / identity | Locator | Supported scope |
|---|---|---|---|---|
| LIT-002 | [McMahan et al. (2017), Communication-Efficient Learning of Deep Networks from Decentralized Data](https://proceedings.mlr.press/v54/mcmahan17a.html) | AISTATS, PMLR 54:1273–1282 | [Original PDF](https://proceedings.mlr.press/v54/mcmahan17a/mcmahan17a.pdf), PDF pp.3 and 5, Eq.1, local objective decomposition, Algorithm 1, §3 | Sample-weighted objective; local training and server model averaging; IID vs label-sharded MNIST experiment |
| LIT-020 | [Li et al. (2020), Federated Optimization in Heterogeneous Networks](https://proceedings.mlsys.org/paper/2020/hash/1f5fe83998a09396ebe6477d9475ba0c-Abstract.html) | MLSys 2020 | [Original PDF](https://proceedings.mlsys.org/paper/2020/file/1f5fe83998a09396ebe6477d9475ba0c-Paper.pdf), PDF p.4 §3.2 Eq.2 and Algorithms 1–2 | Proximal local objective; varying local work; sampling-based aggregation in source |
| LIT-021 | [Bonawitz et al. (2017), Practical Secure Aggregation for Privacy-Preserving Machine Learning](https://research.google/pubs/practical-secure-aggregation-for-privacy-preserving-machine-learning/) | ACM CCS, official research abstract, DOI 10.1145/3133956.3133982 | Abstract; full method and threshold audit pending | Protocol computes aggregate while protecting individual inputs under stated threat assumptions |
| LIT-022 | [Zhu, Liu & Han (2019), Deep Leakage from Gradients](https://papers.neurips.cc/paper_files/paper/2019/hash/60a6c4002cc7b29142def8871531281a-Abstract.html) | NeurIPS 32 | Proceedings abstract | Shared gradients can disclose training data under demonstrated conditions |
| STD-005 | [NIST SP 800-226, Guidelines for Evaluating Differential Privacy Guarantees](https://csrc.nist.gov/pubs/sp/800/226/final) | Final March 2025, DOI 10.6028/NIST.SP.800-226 | Official abstract and publication record | Privacy loss evaluation and implementation hazards; no specific DP mechanism certified here |
| DOC-052 | [Flower framework strategy tutorial](https://flower.ai/docs/framework/tutorial-series-use-a-federated-learning-strategy-pytorch.html) | Rolling official docs | Server-side parameter evaluation | Separate server and client evaluation; changing evaluation cohorts complicate longitudinal comparison; exact release pending |

## Claims

| ID | Section | Sources | Classification |
|---|---|---|---|
| FL-01 | 11 §11.1 | LIT-002 Eq.1/decomposition | Normalized source objective |
| FL-02 | 11 §11.2 | LIT-002 Alg.1 | Guide uses accepted-cohort normalized weighted mean; source pseudocode writes sum over K with n_k/n despite sampling S_t. Do not silently interpret the printed denominator as the accepted cohort. Full-participation specialization matches source; dropout policy explicitly defined here. |
| FL-03 | 11 §11.3 | LIT-020 Eq.2/Alg.2 | Proximal objective normalized from source; synthetic fixture uses full-batch gradient steps and accepted-cohort weights, not original FedProx sampling/aggregation |
| FL-04 | 11 §11.4 | LIT-002, DOC-052 | Source non-IID example and evaluation design; no published results transferred |
| FL-05 | 11 §11.5 | LIT-021, LIT-022, STD-005 | Privacy risk and separate secure aggregation/DP controls, not guaranteed by locality |
| FL-06 | 11 §11.6 | NONE | Guide-derived byte budget and round authority design |
| FL-07 | 11 §11.7 | DOC-052, NONE | Candidate framework and original finite scalar fixture |

## Discrepancies and limitations

- LIT-020 proceedings abstract webpage reports 18.8% mean absolute accuracy improvement, whereas original PDF abstract states 22%. Different numerical claims remain unresolved; neither is used as a guide performance estimate. Full methods and version/correction audit pending.
- LIT-020 explicitly cites McMahan et al.; its Alg.2 averages sampled devices using its sampling convention. The fixture's weighted proximal variant is not a replication of that algorithm.
- NIST SP 800-226 final publication record verified; full-text assessment, independent registry/correction checks, and secure-aggregation threat-model review pending.
- Existing LIT-002 is upgraded from abstract-only to inspected PDF pp.3 and 5. Earlier [foundations crosswalk](crosswalk.md) is preserved as historical evidence.

ED-PASS-04: PDF pp. 1 and 4 and the official HTML abstract were rechecked. The 18.8% versus 22% conflict remains unresolved. Eq. 2 and Algorithm 2 confirm the proximal objective and probability-based client sampling with equal averaging of sampled models, distinct from the guide's accepted-cohort weighted rule. [Review record](primary-source-review-04.md).
