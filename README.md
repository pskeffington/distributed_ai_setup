# Distributed AI Setup

A literature-backed engineering guide to designing, building and validating heterogeneous distributed AI systems across segmented networks. The book covers mathematical foundations, UniFi infrastructure, private overlays, Docker, Kubernetes/K3s, macOS/Linux/ARM workers, AI workloads and operational security.

**Edition status:** 18 chapter drafts and 30 indexed figures. Editorial review and integrated deployment acceptance remain open. Reference topologies and workloads are synthetic unless explicitly identified as measured evidence.

## Contents

| Part | Chapters |
|---|---|
| I. Foundations | [01 — Mathematical foundations](chapters/01-foundations.md)<br>[02 — Network communication](chapters/02-network-communication.md)<br>[03 — Distributed systems](chapters/03-distributed-systems.md) |
| II. Infrastructure and execution | [04 — Network infrastructure](chapters/04-network-infrastructure.md)<br>[05 — Private overlays](chapters/05-private-overlays.md)<br>[06 — Kubernetes and K3s](chapters/06-kubernetes-k3s.md)<br>[07 — Messaging and job scheduling](chapters/07-messaging-job-scheduling.md)<br>[08 — Heterogeneous workers](chapters/08-heterogeneous-workers.md) |
| III. Distributed AI | [09 — Inference and model serving](chapters/09-distributed-inference.md)<br>[10 — Data, tensor and pipeline parallelism](chapters/10-parallelism.md)<br>[11 — Federated learning](chapters/11-federated-learning.md)<br>[12 — AI agents and MCP](chapters/12-mcp-agents.md) |
| IV. Data, security and performance | [13 — Distributed storage and provenance](chapters/13-distributed-storage.md)<br>[14 — Identity, authorization and zero trust](chapters/14-zero-trust-access.md)<br>[15 — Performance optimization](chapters/15-performance.md) |
| V. Deployment and operations | [16 — Multi-site deployment and recovery](chapters/16-multisite-recovery.md)<br>[17 — Reference implementations](chapters/17-reference-implementations.md)<br>[18 — Operations and maintenance](chapters/18-operations-maintenance.md) |

## Small home lab: start here

Follow the [home lab deployment walkthrough](walkthrough/home-lab.md) from hardware and networking foundations through the existing R0 offline, R1 Compose, R2 K3s and R3 site-local integration stages. Each step links to its canonical procedure and acceptance gate. The [UniFi network-build walkthrough](walkthrough/home-lab-network.md) adds the physical port/VLAN and staged network checks; it is designed, not executed. Multi-site R4 is optional and separately gated. The integrated deployment remains blocked until all applicable gates are accepted.

## Engineering resources

| Resource | Purpose |
|---|---|
| [Deployment schema atlas](diagrams/README.md) | Physical and logical architectures, trust boundaries, job flows, AI parallelism and acceptance diagrams |
| [Illustrated build walkthrough](walkthrough/README.md) | Docker and Kubernetes procedures, upstream screenshot references and project capture register |
| [Staged reference build](examples/reference/README.md) | Entry point for offline fixtures, Compose, K3s and integration prerequisites |
| [Literature and evidence index](literature/README.md) | Chapter-specific source crosswalks, historical matrix and evidence boundaries |
| [Chapter and evidence register](planning/chapter-register.md) | Chapter-level sources, figures, specialist crosswalks and acceptance protocols |
| [Foundational claim-to-source crosswalk](literature/crosswalk.md) | Source inspection depth, equation and claim provenance, validation gaps |
| [Operations and maintenance](operations/README.md) | Operational controls, recovery and maintenance procedures |

The atlas distinguishes conceptual diagrams, analytical illustrations and observed same-host measurements. Upstream screenshots illustrate documented interfaces; they are not evidence of a project deployment.

## Access control

The [access management register](security/README.md) defines the grant lifecycle, separation of duties, least privilege, revocation, audit and emergency access. Consult the [role and permission catalog](security/access-policy.json), [grant register template](security/grant-register-template.csv) and [access-control acceptance protocol](validation/access-control-acceptance.md) before provisioning. Real identities, credentials and grants belong in a restricted administrative system.

## Build and validation

Use the staged reference build only in an authorized disposable environment. Review the [dependency register](planning/dependency-register.md) and [dependency acquisition procedure](planning/dependency-acquisition.md) before installing or starting services. Unresolved immutable dependencies must not be substituted with arbitrary versions or image tags.

| Area | Recorded status |
|---|---|
| Book and figures | Drafts complete; independent source review, complete link and render checks, and authentic runtime captures remain open. [Editorial audit](validation/evidence/editorial-audit.json) |
| Offline fixtures | 11 programs exited successfully in the recorded IMP-01 regression; a full clean checkout was not available. [Regression record](validation/imp-01-regression.md) |
| Preflight | 13 self-test checks passed in explicit tree-inventory mode; ordinary clean-checkout validation remains open. [IMP-01b record](validation/imp-01b-preflight.md) |
| Integrated reference build | 0 of 13 deployment gates accepted; dependency, runtime, security and recovery acceptance remain open. [Readiness register](planning/build-readiness.json) |
| Edition and live deployment | Formal release and live deployment approval remain separate, unaccepted gates. [Release acceptance](validation/release-acceptance.md) |

## Development roadmap

- [Research and authoring roadmap](ROADMAP.md) — literature validation, chapter development and editorial milestones.
- [Implementation backlog](planning/implementation-backlog.md) — reproducibility, dependency locks, integration and operational acceptance.
- [Reference acceptance protocol](validation/reference-acceptance.md) — staged tests and evidence required before deployment.

For the next executable reader step, use the [complete offline fixture procedure](examples/reference/README.md#step-1-complete-offline-fixture-sequence). The [GUIDE-02 source reconciliation](validation/guide-02-offline-readiness.md) records the command coverage and baseline source identity checks.

The next implementation gate is IMP-01 clean-checkout reproduction, with IMP-02 dependency acquisition preparation proceeding in parallel. Draft completion and fixture execution do not authorize live deployment.
