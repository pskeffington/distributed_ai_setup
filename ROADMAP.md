# Research and authoring roadmap

| Pass | Deliverable | Acceptance | Status |
|---|---|---|---|
| DAI-00 | Guide scaffold, initial matrix and scope | Repository paths and source identities recorded | REVIEW |
| DAI-01 | Foundations and primary literature | Verify titles, authors, original versions, equations, exact locators and assumptions | IN PROGRESS |
| DAI-02 | Network and UniFi engineering chapters | Versioned official docs and standards, synthetic diagrams, no private site data | REVIEW |
| DAI-03 | Cluster and scheduling chapters | Pinned dependencies and reproducible synthetic examples | IN PROGRESS |
| DAI-04 | Inference, parallelism and federated learning | Primary-source methods and benchmark boundaries | IN PROGRESS |
| DAI-05 | Storage, MCP, identity and security | Claim-to-source ledger, independent review | IN PROGRESS |
| DAI-06 | Benchmark harness and reference implementations | Repeated comparable tests; observed logs and hashes | IN PROGRESS |
| DAI-07 | Cross-site and recovery guide | Disposable lab tests, explicit authorization before live deployment | DEFERRED |
| DAI-08 | Editorial and citation audit | No unsupported claims, checked links, release approval | IN PROGRESS |

For each source record identity, source type, version, DOI where verified, locator, claim, method, limitation and verification status. Do not store copyrighted full texts without rights. Keep vendor documentation separate from scientific publications. Independent reviewers are proposed roles, not executed agents. On failure preserve last validated revision; log discrepancy and return to work. No deployment, network change or publication authorized.

DAI-01.01: Amdahl/Gustafson source-page and equation crosswalk, Figure 14 SVG/CSV, guide-derived communication budget. REVIEW; correction checks, broader communication literature and independent graphical QA pending. Next DAI-01.02: latency/bandwidth and collective communication primary literature.

## Roadmap governance — DAI-RM-01

Objective: deliver an illustrated, literature-backed, reproducible engineering guide and separately gated reference implementation for heterogeneous distributed AI across segmented networks. No operator-host deployment or publication authorized. Roadmap orchestrator workflow applied; no independent agent invocation claimed.

### Milestones and critical path

| Milestone | Owner role | Dependencies | Exit evidence |
|---|---|---|---|
| M1 Foundations | Research lead | Existing source matrix | Verified primary-source identity and locators, assumptions and mathematical tests (DAI-01) |
| M2 Network architecture | Network engineer | M1 communication model | Versioned standards/vendor docs, synthetic diagrams and flow contract (DAI-02) |
| M3 Execution substrate | Systems engineer | M2 | Reproducible disposable cluster, job contract, native worker protocol (DAI-03) |
| M4 AI workloads | ML engineer | M1, M3 | Source-linked inference/training/federated methods and synthetic correctness (DAI-04) |
| M5 Trust and data | Security/data lead | M2, M3 | Independent policy review, provenance and authorization tests (DAI-05); security design begins before M3 |
| M6 Reference build | Build/QA lead | M3–M5 | Locked dependencies, native tests, benchmark artifacts and restore rehearsal (DAI-06) |
| M7 Multi-site pilot | Operator/network lead | M6, explicit authorization | Verified host and network, VPN fail-closed, recovery tests (DAI-07; deferred) |
| M8 Editorial release | Editorial lead | M1–M6 and applicable M7 evidence | Crosswalk audit, rendered figures, independent review; distinguish untested deployment instructions (DAI-08) |

Chapter mapping and evidence gates: [chapter register](planning/chapter-register.md). Each owner is a proposed role; execution and acceptance must be separately recorded. Critical path M1→M2→M3→M4/M5→M6; publication does not imply M7 completed.

### Next executable passes

- DAI-01.02 REVIEW: retrieve LogP and all-reduce original papers, verify definitions/equations and page locators, distinguish simple latency-bandwidth approximation from LogP; add communication illustration and numerical checks. Deliver chapters/02-network-communication.md and source crosswalk; independent mathematical review required before acceptance.
- DAI-01.03 REVIEW: trace distributed ordering literature, distinguish causal ordering from physical timestamps; update job-state figure and failure semantics.
- DAI-02.01 REVIEW: verify UniFi, WireGuard, Tailscale/Headscale and K3s versioned documentation, standards, network measurement assumptions; separate vendor statements from measured behavior.
- DAI-03.01 REVIEW: review scheduling and orchestration primary research, then pin disposable manifest dependencies.
- DAI-04.01 REVIEW: review serving, parallelism and federation methods; add source-linked illustrations and workload-specific benchmark design.

Rollback for each pass: preserve prior accepted content, revert scoped revision or record discrepancy; never mark a missing test passed. Evidence: exact source URI/version, claim ID and locator, commit, commands, exits, artifact hashes and independent reviewer decision. Review gates require identity, locator, mathematical/method validity, reproducibility and graphical accessibility. No fabricated graphs or unverified performance numbers.

DAI-01.02: Chapter 2, LIT-008/009 source-page crosswalk and Figure 15 with analytical CSV committed. Arithmetic checked for nonnegative finite outputs, P=1 and four-worker 1 Gbit/s scenario in generation script. No runtime benchmarks or rendered figure QA. Next DAI-01.03 ordering and failure semantics; prior independent review remains open.

DAI-01.03: Chapter 03, updated Figure 07, Figure 16, LIT-010 page-level crosswalk, LIT-012 proceedings identity, and finite-trace check added. Checked the synthetic example in JavaScript: 14 causal pairs, no violations; converse counterexample confirmed. No runtime failure injection, Node CLI test, rendered figure review or independent acceptance. Next DAI-02.01: verify network/overlay/K3s official documentation; retain independent review of M1 as a release gate.

DAI-LIT-XW-01 REVIEW: 12 source records reconciled to 22 claims; six page-inspected, six abstract-level. Corrected LogP stall qualification, all-reduce assumptions, logical-clock restart continuity, and Raft client semantics. ID/referential integrity and analytical arithmetic checked. Independent DOI/correction review and empirical testing remain pending. Proceed to DAI-02.01 without promoting M1 to accepted. [Crosswalk](literature/crosswalk.md).

DAI-02.01: Chapters 04–05, 15 source records (one research abstract, two RFCs and twelve project/vendor documents), 12 mapped claims, updated Figures 02–04 and 14 specified network acceptance tests. Rolling docs reviewed 2026-12-06; exact release pins, independent review, rendering and runtime acceptance remain open. Next DAI-03.01: primary scheduling literature, release-specific K3s/Kubernetes compatibility and disposable cluster instructions. No live changes.

DAI-03.01: Chapter 06, Borg abstract and nine implementation references, nine claims, pinned K3s v1.36.7+k3s1 and four publisher SHA-256 values, disposable single-server procedure, restricted namespace, NetworkPolicy examples and synthetic job template. Twelve acceptance tests specified, none executed in a cluster. Workload image digest, independent review, actual download verification and runtime tests remain pending. Next DAI-03.02: Chapter 07, NATS JetStream/PostgreSQL job authority, transactional outbox and retry/fencing semantics; pin dependencies and design failure tests before implementation.

DAI-03.02 REVIEW: Chapter 07, 17 implementation sources and two visual references, seven claim groups, isolated Compose bootstrap, SQL ledger and sequential smoke fixture, Figures 17–18, 12 runtime acceptance cases and 12 capture checkpoints. No Docker, Kubernetes, PostgreSQL or NATS runtime available during authoring; image digests and actual captures pending. Source references are not screenshots of this project. Next DAI-03.03: authenticated worker/API contract and integration implementation, digest resolution and disposable tests/captures.

DAI-03.03 REVIEW: Chapter 08, seven source records and six claim groups, worker/API contract, heterogeneous placement and identity design, Figure 19 and 15 acceptance cases. Seven offline TLS/parser/capability cases passed (Python 3.13.5/OpenSSL 3.5.5); transcript and exact source hash retained. Generation-aware SQL claim and stale-generation test amended, not run. Full authenticated NATS/PostgreSQL integration, image and runtime/model pins, target-platform tests, actual deployment screenshots and independent review remain open. Next DAI-04.01: Chapter 09 inference-serving literature and benchmark methodology; retain DAI-03 integration as a prerequisite to deployment rather than blocking theoretical authoring.

DAI-04.01 REVIEW: Chapter 09, LIT-011 page-level upgrade (arXiv v1 pp.4–7), three new research abstracts and three implementation references; seven claims, Figure 20 and 14 analytical assertions passed in JavaScript. Twelve acceptance cases (three analytical groups passed, nine runtime cases untested). No model serving or accelerator evidence. Next DAI-04.02: Chapter 10, tensor/pipeline/data parallelism, primary-source method crosswalk, communication and pipeline utilization models. Runtime release pins, actual screenshots and previous integration gates remain open.

DAI-04.02 REVIEW: Chapter 10, Megatron-LM page-level upgrade, GPipe original pages, Li et al. bibliographic/abstract evidence, five versioned implementation references, Figure 21 and seven mapped claims. 14 analytical assertions passed in JavaScript; actual two-rank CPU DDP test passed (PyTorch 2.10.0+cpu, Python 3.13.5, Gloo, unequal shards). No Docker/K3s/GPU or multi-host execution. Next DAI-04.03: Chapter 11, federated learning, FedAvg equations, non-IID evaluation and privacy limitations. Prior integration and screenshot gates remain open.

DAI-04.03 REVIEW: Chapter 11, LIT-002 page upgrade, five new research/guidance/implementation records, seven claim mappings, Figure 22 with original SVG and CSV, updated Figure 09 and 15 numerical assertions passed. FedProx abstract/PDF accuracy discrepancy recorded without using either numerical claim. Twelve acceptance cases; three analytical groups passed, nine deployment/privacy groups untested. Next DAI-05.01: Chapter 12, MCP versioned protocol, tool boundaries and authorization, bounded synthetic request fixture. Existing deployment, integration, screenshot and independent-review gates remain open.

DAI-05.01 REVIEW: Chapter 12, nine official source records, seven claim mappings, modern MCP revision 2026-07-28 and legacy 2025-11-25 comparison, Figure 23 and updated Figures 06/11. 18 offline policy checks passed, grouped into four acceptance cases; eight integration cases not run. Official Inspector visual reference added; no live SDK, OAuth, broker, database, tool effects or deployment screenshots. Next DAI-05.02: Chapter 13 storage, immutable artifacts, provenance, scoped access and backup/restore. Retain all deployment and independent security gates.

DAI-05.02 REVIEW: Chapter 13, ten official standards/implementation sources, seven mapped claims, Figures 10/24, scoped immutable artifact and provenance design, fourteen acceptance cases. Seven actual Python 3.13.5 filesystem tests passed; seven integration cases remain unrun. Source SHA-256 and transcript recorded. Docker/CSI, object backend, database PITR, authenticated artifact API, independent restore and screenshots pending. Next DAI-05.03: Chapter 14 zero trust, identity lifecycle, least privilege, egress policy, threat model and bounded security tests. Keep prior independent review and deployment gates open.

DAI-05.03 REVIEW: Chapter 14, canonical access management register, versioned role policy and grant template, Figure 25, six new authoritative records plus LIT-005 abstract verification. 27 finite predicate checks passed; nine integration gates not run. No live authorization changes. Next DAI-06.01: Chapter 15 performance measurement, reproducible benchmark design and acceptance. All access control integration gates remain mandatory.

DAI-06.01 REVIEW: Chapter 15, five authoritative records, six claim groups, Figure 26 and raw CSV, actual Python 3.13.5 socketpair echo fixture (nine trials, 288 timed observations, 72 warmup exchanges, exit 0). Summaries independently recalculated from raw data. No Ethernet, VPN, GPU, AI workload, Docker/K3s or runtime screenshots. Seven further acceptance gates remain open. Next DAI-07.01: Chapter 16, multi-site deployment, partition handling and recovery design using synthetic topology; live pilot deferred. Chapter 17 will consolidate reproducible reference implementations after design gates.

DAI-07.01 REVIEW: Chapter 16, five new source records, Gilbert/Lynch PDF pp.2–4 inspected, Figures 27–28, 26 finite sequential recovery checks passed. Live pilot remains DEFERRED. New blocking integration requirement: externally allocated recovery incarnation, former-writer fencing and reconciliation of lost acknowledgments before admission. Chapter 7 SQL and Chapter 8 protocol do not yet implement this. Next DAI-06.02: Chapter 17 integrated reference implementation and reproducible build gates, including this recovery requirement. No actual failover or deployment captures.

DAI-06.02 REVIEW: Chapter 17, unified staged build runbook, thirteen-stage machine-readable readiness register, dependency register, Figure 29, two new official references and 11 static preflight checks passed. All 13 stage gates remain unaccepted; five lock blockers explicitly reported. Node CLI, Compose/K3s runtime and integrated service execution not run. Next DAI-08.01: Chapter 18 operational maintenance, evidence/edition audit and release gates; integrated implementation remains a separate blocked workstream. Live deployment remains deferred.

DAI-08.01 REVIEW: Chapter 18, all eighteen chapter drafts present, four new guidance/implementation sources (122 unique source IDs total), Figure 30, operational register, release acceptance and implementation backlog. Scoped baseline audit: 17 chapter and 15 literature files, 119 relative links, zero missing targets and no hits for specified private-reference patterns. Consolidated fragmented atlas and restored README links. Independent source/graphical review, full link/anchor sweep, 42 deployment captures and 13 build gates remain open. No formal edition or live deployment authorized. Next IMP-01: clean offline fixture rerun, exact source/evidence hashes and toolchain reconciliation; continue editorial findings in parallel. No integrated runtime claimed.

IMP-01 PARTIAL: actual Python/Node CLI regression, 11/12 programs passed with baseline SHA-256 Git blob matches; 6 deterministic historical output projections matched exactly. Raw second IPC run retained. Direct Git DNS failure prevented full clean checkout, preflight CLI not run; independent review and dependency provenance outstanding. G00 remains PARTIAL, all 13 gates unaccepted. Finish clean checkout/preflight and independent reproduction before IMP-02 acceptance. [Regression report](validation/imp-01-regression.md).

IMP-01b PARTIAL: reproduced hard-coded blocker-count defect, corrected preflight and executed 13 checks with explicit connector-tree inventory, verified all 11 prior log hashes, negative CLI cases and synthetic resolved lock. Local-filesystem check correctly rejected partial checkout. G00 unaccepted; IMP-02 acquisition procedure prepared, G02 still partial, exact registry digest unavailable. [Evidence](validation/imp-01b-preflight.md). Next: authorized clean checkout/local preflight and immutable artifact acquisition; no deployment.
