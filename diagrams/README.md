# Deployment schema atlas

Original guide figures include proposed architectures, analytical illustrations and observed same-host IPC measurements (Figure 26). None is an as-built deployment screenshot. Read each caption for evidence scope. Mermaid source is editable. Related chapter mappings combine the original atlas and chapter register; they identify relevant reading, not evidence of deployment. Text alternatives support reading without diagrams; independent rendering, contrast and technical review remain pending.

| Figure | Schema | Evidence class | Related chapters |
|---|---|---|---|
| 01 | [Physical deployment](01.md) | Conceptual / proposed | 17,02,04,08 |
| 02 | [Network zones and trust boundaries](02.md) | Conceptual / proposed | 14,04 |
| 03 | [WAN underlay and private overlay](03.md) | Conceptual / proposed | 16,02,05 |
| 04 | [IPv4 and IPv6 egress decision](04.md) | Conceptual / proposed | 14,02,04,05 |
| 05 | [Kubernetes service placement](05.md) | Conceptual / proposed | 17,06,07 |
| 06 | [MCP and job execution sequence](06.md) | Conceptual / proposed | 12,17,03,07,08 |
| 07 | [Job state and recovery](07.md) | Conceptual / proposed | 16,03,07 |
| 08 | [Independent inference versus model parallelism](08.md) | Conceptual / proposed | 10,09 |
| 09 | [Federated learning](09.md) | Conceptual / proposed | 11 |
| 10 | [Storage and provenance](10.md) | Conceptual / proposed | 13,14 |
| 11 | [Identity and management planes](11.md) | Conceptual / proposed | 12,14 |
| 12 | [Deployment gates and rollback](12.md) | Conceptual / proposed | 16,17,18 |
| 13 | [DNS and service discovery](13.md) | Conceptual / proposed | 02,04,06 |
| 14 | [Fixed-workload theoretical scaling](14.md) | Analytical / synthetic | 15,01 |
| 15 | [Logical ring and communication budget](15.md) | Analytical / synthetic | 10,15,02 |
| 16 | [Logical clocks and causal edges](16.md) | Analytical / synthetic | 03 |
| 17 | [Transactional outbox and failure window](17.md) | Conceptual / proposed | 16,07 |
| 18 | [Build and visual verification sequence](18.md) | Conceptual / proposed | 17,06,07 |
| 19 | [Worker identity and heterogeneous execution](19.md) | Conceptual / proposed | 14,17,08 |
| 20 | [Ideal sequence capacity and memory budget](20.md) | Analytical / synthetic | 15,09 |
| 21 | [Pipeline schedule and communication budget](21.md) | Analytical / synthetic | 10,15 |
| 22 | [Synthetic federated objective trajectories](22.md) | Analytical / synthetic | 11,15 |
| 23 | [MCP trust and execution boundaries](23.md) | Conceptual / proposed | 12,14,17 |
| 24 | [Artifact lifecycle and recovery boundary](24.md) | Conceptual / proposed | 13,14,16,17 |
| 25 | [Access governance and enforcement](25.md) | Conceptual / proposed | 12,14,18 |
| 26 | [Observed IPC baseline and benchmark stages](26.md) | Observed IPC + planned stages | 15,17 |
| 27 | [Multi-site reference topology](27.md) | Conceptual / proposed | 16,17 |
| 28 | [Recovery admission gates](28.md) | Conceptual / proposed | 16,18 |
| 29 | [Reference implementation gates](29.md) | Conceptual / proposed | 17,18 |
| 30 | [Maintenance and acceptance lifecycle](30.md) | Conceptual / proposed | 18 |

[Visual capture register](../walkthrough/README.md) | [Release acceptance](../validation/release-acceptance.md). No fabricated measurements or captures.
