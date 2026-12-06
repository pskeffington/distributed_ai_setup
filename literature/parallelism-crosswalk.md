# DAI-04.02 — Parallelism source crosswalk

Reviewed 2026-12-06. Exact PDF pages inspected for Megatron-LM and GPipe; Li et al. identity/abstract checked against publisher and DBLP. Documentation versions are distinct from the observed CPU fixture version. Correction/retraction status and independent review remain pending.

| ID | Source | Type/version | Locator | Supported scope |
|---|---|---|---|---|
| LIT-003 | [Shoeybi et al., Megatron-LM](https://arxiv.org/pdf/1909.08053v4) | arXiv:1909.08053v4, 2020-03-13, initial 2019 preprint | PDF pages 4–5 (no printed page numbers), §3, equations 1–3, Figures 3–4 | Column/row partition and two forward plus two backward all-reduces in their transformer layer |
| LIT-018 | [Huang et al., GPipe](https://proceedings.neurips.cc/paper_files/paper/2019/file/093f65e080a295f8076b1c5722a46aa2-Paper.pdf) | NeurIPS 32, 2019 | Printed/PDF pp.3–4, §2.2–2.3, Fig.2c | Microbatch fill/drain, synchronous update and bubble term |
| LIT-019 | [Li et al., PyTorch Distributed](https://doi.org/10.14778/3415478.3415530) | PVLDB 13(12), 3005–3018, 2020 | Abstract and bibliographic record; [DBLP](https://dblp.org/rec/journals/pvldb/LiZVSNLPSVDC20.html) | Replicated model gradient synchronization, historical implementation v1.5; full paper methods not audited |
| DOC-047 | [PyTorch DDP](https://docs.pytorch.org/docs/2.10/generated/torch.nn.parallel.DistributedDataParallel.html) | 2.10 docs | DDP API and gradient averaging | Match loss normalization to rank reduction |
| DOC-048 | [torchrun](https://docs.pytorch.org/docs/2.10/elastic/run.html) | 2.10 docs | Single-node launch | Process launch, ranks and rendezvous |
| DOC-049 | [torch.distributed](https://docs.pytorch.org/docs/2.10/distributed.html) | 2.10 docs | Backends and initialization | CPU Gloo, compatible CUDA/NCCL candidate |
| DOC-050 | [Tensor parallelism](https://docs.pytorch.org/docs/2.15/distributed.tensor.parallel.html) | 2.15 docs | Tensor parallel API | Candidate future implementation; not tested under 2.10 |
| DOC-051 | [Pipeline parallelism](https://docs.pytorch.org/docs/stable/distributed.pipelining.html) | 2.15 stable docs at inspection | API status and pipeline description | Alpha API; version-specific review required |

| Claim ID | Guide section | Sources | Relationship and limits |
|---|---|---|---|
| PAR-01 | 10 §10.1 | LIT-019,DOC-047 | Replicated gradients; sample weighting derived here, actual tiny CPU test |
| PAR-02 | 10 §10.2 | LIT-003 §3 | Source method, nonlinear column split; not a universal modern TP implementation |
| PAR-03 | 10 §10.2 | LIT-003 Fig.4, LIT-009 | Guide communication estimate combines source collective count and conditional ring model |
| PAR-04 | 10 §10.3 | LIT-018 pp.3–4 | Source asymptotic bubble expression; exact equal-stage forward schedule derived separately |
| PAR-05 | 10 §10.4 | LIT-003,LIT-018 | Complementary approaches, not automatic interoperability |
| PAR-06 | 10 §10.5 | DOC-047–049 | Executed CPU DDP fixture; not multi-host or model scale evidence |
| PAR-07 | 10 §10.5 | DOC-050–051 | Future GPU and pipeline API investigation |

No primary paper copied or benchmark numbers reproduced. Megatron explicitly cites the earlier Huang et al. GPipe work in §3; this establishes a citation to that earlier version, not adoption of its pipeline. [Foundations crosswalk](crosswalk.md) is retained as historical evidence; LIT-003 now has page-level support in this register.
