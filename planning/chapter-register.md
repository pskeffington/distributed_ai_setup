# Chapter-to-literature and deployment register

IDs below abbreviate LIT-xxx. Existing and newly queued sources are not automatically validated. Missing sources are explicit research tasks. Figures are guide illustrations, not primary-source reproductions. Figure mappings match the atlas; related illustrations may extend beyond the chapter's principal figure. All chapters require an independent evidence review before acceptance.

| Chapter | Topic | Literature anchors / gaps | Figures | Pass | Acceptance |
|---|---|---|---|---|---|
| 01 | Scaling and computation | 006,007,008 | 14 | DAI-01 | Derive assumptions and limits; reproduce analytical curves |
| 02 | Topology and communication | 008,009; network measurement standards pending | 01,03,04,13,15 | DAI-01/02 | Measure latency, throughput, MTU and contention; distinguish model from observation |
| 03 | Distributed systems | 001,010 (page-verified),012 (extended-version section 8); scheduling sources pending | 06,07,16 | DAI-01/03 | Specify ordering, retry, deduplication and failure semantics |
| 04 | UniFi infrastructure | 005; STD-001–002, DOC-001–003, DOC-011; release pins pending | 01,02,04,13 | DAI-02 | Version-specific network design; synthetic allow/deny verification |
| 05 | Private overlays | 005,013; DOC-004–010, DOC-012; full paper and release pins pending | 03,04 | DAI-02 | Compare direct/relay, routes, identity and egress |
| 06 | Kubernetes | 001,014; DOC-011,013–021; release pinned; runtime pending | 05,13,18 | DAI-03 | Pinned manifests, disposable cluster, DNS and policy evidence |
| 07 | Task scheduling | 001,010,012; DOC-022–032; runtime and integration pending | 05,06,07,17,18 | DAI-03 | Durable job contract and failure injection |
| 08 | Heterogeneous compute | 001,004; STD-003–004, DOC-039–043; runtime pins pending | 01,06,19 | DAI-03/04 | Native Mac/Linux tests; capability registry and resource bounds |
| 09 | Inference serving | 004,011 (preprint pages 4–7),015–017; DOC-044–046 | 08,20 | DAI-04 | Latency, throughput, memory and model correctness baseline |
| 10 | Model parallelism | 003 (PDF pp.4–5),008,009,018–019; DOC-047–051 | 08,15,21 | DAI-04 | Communication equations, compatible hardware, measured synchronization |
| 11 | Federated learning | 002 (PDF pp.3,5),020–022; STD-005,DOC-052 | 09,22 | DAI-04 | Aggregation method, threat boundaries and controlled data partitions |
| 12 | Agents and MCP | 005; DOC-053–061; protocol pinned, SDK pending | 06,11,23,25 | DAI-05 | Protocol negotiation, identity and bounded tool calls |
| 13 | Storage and provenance | 010; STD-006–007, DOC-062–069; backend pins pending | 10,24 | DAI-05 | Hash verification, scoped artifact API and restore |
| 14 | Zero trust and access management | 005; STD-008,DOC-070–074 | 02,04,10,11,19,23,24,25 | DAI-05 | Independent access-control and egress review |
| 15 | Performance | 006,007,008,009,011; STD-009–010,DOC-075–077 | 14,15,20,21,22,26 | DAI-06 | Repeatable benchmark harness, uncertainty and baseline |
| 16 | Multi-site recovery | 004,005,010,012,023; STD-011,DOC-078–080 | 03,07,12,17,24,27,28 | DAI-07 | Disposable site partition and revocation tests |
| 17 | Reference implementations | All applicable sources; DOC-081–082; unresolved pins in dependency register | 01,05,06,12,18,19,23,24,26,27,29 | DAI-06 | Reproduce from clean environment; no live apply |
| 18 | Operations and acceptance | 005,010; STD-012–014,DOC-083 | 12,25,28,29,30 | DAI-08 | Independent source, graphical, build and security review |

## Acceptance checklist

For every chapter: verify publication identity and source type, exact claim locators, equations and assumptions; cite primary evidence separately from vendor version docs; specify reproducible lab and negative tests where relevant; render figures and check labels/contrast; record remaining limitations. For software: pin versions and run tests in authorized disposable environments. For live deployment: operator approval, inventory, independent security/recovery verification and rollback. VPN bypass or IPv6 egress leakage must be resolved before external connectivity is accepted.

[DAI-LIT-XW-01 claim-to-source ledger](../literature/crosswalk.md) is the current evidence-depth register; page inspection does not satisfy implementation acceptance.

[Network source crosswalk](../literature/network-crosswalk.md) and [acceptance protocol](../validation/network-acceptance.md) define DAI-02.01 scope.

[Orchestration crosswalk](../literature/orchestration-crosswalk.md) and [cluster acceptance](../validation/cluster-acceptance.md) define DAI-03.01.

[Messaging evidence](../literature/messaging-crosswalk.md), [visual walkthrough](../walkthrough/README.md) and [job acceptance](../validation/job-acceptance.md) define the next service gates.

[Worker crosswalk](../literature/worker-crosswalk.md) and [worker acceptance](../validation/worker-acceptance.md) define DAI-03.03. Seven isolated fixture cases passed; full integration and target-specific acceptance remain open.

[Inference crosswalk](../literature/inference-crosswalk.md) and [inference acceptance](../validation/inference-acceptance.md) define DAI-04.01.

[Parallelism crosswalk](../literature/parallelism-crosswalk.md) and [parallelism acceptance](../validation/parallelism-acceptance.md) define DAI-04.02.

[Federated crosswalk](../literature/federated-crosswalk.md) and [federated acceptance](../validation/federated-acceptance.md) define DAI-04.03.

[MCP crosswalk](../literature/mcp-crosswalk.md) and [MCP acceptance](../validation/mcp-acceptance.md) define DAI-05.01.

[Storage crosswalk](../literature/storage-crosswalk.md) and [storage acceptance](../validation/storage-acceptance.md) define DAI-05.02.

[Access management register](../security/README.md), [access control crosswalk](../literature/access-control-crosswalk.md) and [acceptance protocol](../validation/access-control-acceptance.md) define DAI-05.03.

[Performance crosswalk](../literature/performance-crosswalk.md) and [benchmark acceptance](../validation/performance-acceptance.md) define DAI-06.01.

[Recovery crosswalk](../literature/recovery-crosswalk.md) and [recovery acceptance](../validation/recovery-acceptance.md) define DAI-07.01.

[Reference build readiness](build-readiness.json), [dependency register](dependency-register.md) and [integration acceptance](../validation/reference-acceptance.md) define DAI-06.02.

[Operations crosswalk](../literature/operations-crosswalk.md), [operational register](../operations/README.md), [release acceptance](../validation/release-acceptance.md) and [implementation backlog](implementation-backlog.md) define the transition from drafting to verification.
