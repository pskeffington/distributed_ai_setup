# Deployment schema atlas

Original guide figures include proposed architectures, analytical illustrations and observed same-host IPC measurements (Figure 26). None is an as-built deployment screenshot. Read each caption for evidence scope. Mermaid source is editable; independent rendering, graphical accessibility and technical review remain pending.

| Figure | Schema | Chapters |
|---|---|---|
| 01 | [Physical deployment](01.md) | 04,08,17 |
| 02 | [Network zones and trust boundaries](02.md) | 04,14 |
| 03 | [WAN underlay and private overlay](03.md) | 05,16 |
| 04 | [IPv4 and IPv6 egress decision](04.md) | 04,05,14 |
| 05 | [Kubernetes service placement](05.md) | 06,07,17 |
| 06 | [MCP and job execution sequence](06.md) | 07,08,12 |
| 07 | [Job state and recovery](07.md) | 03,07,16 |
| 08 | [Independent inference versus model parallelism](08.md) | 09,10 |
| 09 | [Federated learning](09.md) | 11 |
| 10 | [Storage and provenance](10.md) | 13,14 |
| 11 | [Identity and management planes](11.md) | 12,14 |
| 12 | [Deployment gates and rollback](12.md) | 17,18 |
| 13 | [DNS and service discovery](13.md) | 04,06 |
| 14 | [Fixed-workload theoretical scaling](14.md) | 01,15 |
| 15 | [Logical ring and communication budget](15.md) | 02,10,15 |
| 16 | [Logical clocks and causal edges](16.md) | 03 |
| 17 | [Transactional outbox and failure window](17.md) | 07,16 |
| 18 | [Build and visual verification sequence](18.md) | 06,07,17 |
| 19 | [Worker identity and heterogeneous execution](19.md) | 08,14,17 |
| 20 | [Ideal sequence capacity and memory budget](20.md) | 09,15 |
| 21 | [Pipeline schedule and communication budget](21.md) | 10,15 |
| 22 | [Synthetic federated objective trajectories](22.md) | 11,15 |
| 23 | [MCP trust and execution boundaries](23.md) | 12,14,17 |
| 24 | [Artifact lifecycle and recovery boundary](24.md) | 13,14,16,17 |
| 25 | [Access governance and enforcement](25.md) | 12,14,18 |
| 26 | [Observed IPC baseline and benchmark stages](26.md) | 15,17 |
| 27 | [Multi-site reference topology](27.md) | 16,17 |
| 28 | [Recovery admission gates](28.md) | 16,18 |
| 29 | [Reference implementation gates](29.md) | 17,18 |
| 30 | [Maintenance and acceptance lifecycle](30.md) | 18 |

[Visual capture register](../walkthrough/README.md) | [Release acceptance](../validation/release-acceptance.md). No fabricated measurements or captures.
