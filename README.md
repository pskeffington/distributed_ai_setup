# Distributed AI Setup

A literature-backed engineering guide to designing and deploying heterogeneous distributed AI across segmented networks. Examples use synthetic topologies and workloads. Complete chapter draft, 2026-12-06. Editorial and deployment acceptance remain open.

## Reading sequence

| Chapter | Subject |
|---|---|
| 01 | [Mathematical foundations: speedup, scaling, communication cost](chapters/01-foundations.md) |
| 02 | [Graphs, topology, latency, bandwidth and network measurement](chapters/02-network-communication.md) |
| 03 | [Distributed systems: scheduling, consistency, fault tolerance](chapters/03-distributed-systems.md) |
| 04 | [Reference infrastructure and segmentation](chapters/04-network-infrastructure.md) |
| 05 | [Private overlays: WireGuard, Tailscale, Headscale](chapters/05-private-overlays.md) |
| 06 | [Kubernetes and K3s orchestration](chapters/06-kubernetes-k3s.md) |
| 07 | [Messaging, task scheduling and durable job state](chapters/07-messaging-job-scheduling.md) |
| 08 | [Heterogeneous macOS/Linux/ARM execution](chapters/08-heterogeneous-workers.md) |
| 09 | [Distributed inference and model serving](chapters/09-distributed-inference.md) |
| 10 | [Data, tensor and pipeline parallelism](chapters/10-parallelism.md) |
| 11 | [Federated learning](chapters/11-federated-learning.md) |
| 12 | [AI agents and MCP](chapters/12-mcp-agents.md) |
| 13 | [Storage, provenance and data locality](chapters/13-distributed-storage.md) |
| 14 | [Identity, authorization and zero trust](chapters/14-zero-trust-access.md) |
| 15 | [Performance and communication optimization](chapters/15-performance.md) |
| 16 | [Multi-site deployment and recovery](chapters/16-multisite-recovery.md) |
| 17 | [Reproducible reference implementations](chapters/17-reference-implementations.md) |
| 18 | [Operational acceptance and maintenance](chapters/18-operations-maintenance.md) |

Start with [literature matrix](literature/matrix.md), [research roadmap](ROADMAP.md), and [chapter 1 draft](chapters/01-foundations.md).

## Graphical deployment schemas

[Deployment schema atlas](diagrams/README.md) — 30 indexed figures spanning physical deployment, networking, orchestration, job lifecycle, AI parallelism and acceptance. Figures distinguish conceptual designs, analytical illustrations and observed same-host IPC measurements. No as-built deployment is claimed.

[Chapter-to-literature register](planning/chapter-register.md) — research gaps, figure mapping, pass ownership and acceptance criteria for all 18 chapters.

[Chapter 2 — Network communication mathematics](chapters/02-network-communication.md) | [Figure 15 — Logical ring](diagrams/15.md).

[Chapter 3 — Distributed ordering and failure semantics](chapters/03-distributed-systems.md) | [Figure 16 — Logical clocks](diagrams/16.md).

[Claim-to-source crosswalk — DAI-LIT-XW-01](literature/crosswalk.md): current evidence depth, chapter claims, equations and open validation gates.

[Network standards and implementation crosswalk](literature/network-crosswalk.md) | [Network acceptance protocol](validation/network-acceptance.md).

[Orchestration crosswalk](literature/orchestration-crosswalk.md) | [Disposable K3s reference procedure](examples/k3s/README.md) | [Cluster acceptance](validation/cluster-acceptance.md).

[Illustrated Docker and Kubernetes build walkthrough](walkthrough/README.md) | [Compose service setup](examples/compose/README.md) | [Messaging evidence register](literature/messaging-crosswalk.md).

[Worker protocol fixture](examples/worker/README.md) | [Worker acceptance](validation/worker-acceptance.md) | [Worker evidence crosswalk](literature/worker-crosswalk.md).

[Inference crosswalk](literature/inference-crosswalk.md) | [Analytical fixture and serving preparation](examples/inference/README.md) | [Inference acceptance](validation/inference-acceptance.md).

[Parallelism crosswalk](literature/parallelism-crosswalk.md) | [CPU and analytical fixtures](examples/parallelism/README.md) | [Parallelism acceptance](validation/parallelism-acceptance.md).

[Federated crosswalk](literature/federated-crosswalk.md) | [Numerical fixture](examples/federated/README.md) | [Federated acceptance](validation/federated-acceptance.md).

[MCP crosswalk](literature/mcp-crosswalk.md) | [Tool policy fixture and Inspector setup](examples/mcp/README.md) | [MCP acceptance](validation/mcp-acceptance.md).

[Storage crosswalk](literature/storage-crosswalk.md) | [Integrity and recovery fixture](examples/storage/README.md) | [Storage acceptance](validation/storage-acceptance.md).

## Access control management

[Canonical access management register](security/README.md) | [Role and permission catalog](security/access-policy.json) | [Grant register template](security/grant-register-template.csv) | [Acceptance protocol](validation/access-control-acceptance.md).

[Performance crosswalk](literature/performance-crosswalk.md) | [Benchmark harness](examples/benchmark/README.md) | [Performance acceptance](validation/performance-acceptance.md).

[Recovery crosswalk](literature/recovery-crosswalk.md) | [Recovery fixture and runbook](examples/recovery/README.md) | [Recovery acceptance](validation/recovery-acceptance.md).

## Start the reference build

[Staged reference runbook](examples/reference/README.md) | [Dependency register](planning/dependency-register.md) | [Build readiness and blockers](planning/build-readiness.json) | [Integration acceptance](validation/reference-acceptance.md). Deployment remains blocked.

## Maintenance and release

[Operational register](operations/README.md) | [Release acceptance](validation/release-acceptance.md) | [Scoped editorial audit](validation/evidence/editorial-audit.json) | [Implementation backlog](planning/implementation-backlog.md). All eighteen chapters drafted; independent review, integrated runtime and release approval remain open.

[IMP-01 offline regression](validation/imp-01-regression.md): 11 of 12 programs passed with verified Git source hashes; full clean checkout and preflight CLI remain blocked.

[IMP-01b preflight follow-up](validation/imp-01b-preflight.md) | [Dependency acquisition procedure](planning/dependency-acquisition.md). Tree-backed static validation passed; clean checkout and immutable locks remain open.
