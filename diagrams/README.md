# Deployment schema atlas

All figures are synthetic planned designs, not as-built diagrams. Solid arrows indicate intended flow, dashed arrows indicate optional/denied/annotation as labeled. Read captions for scope. Mermaid source is editable and GitHub-renderable; rendering and independent technical review pending. No private addresses, credentials or actual site topology.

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

Future figures: switch port/cable inventory, measured scaling plots, accelerator topology, collective algorithms and site partition recovery. Link figure IDs from each chapter as written; crosswalk scientific claims to literature matrix. No fabricated measurements. Before release render every figure and verify labels, direction, trust boundaries and accessibility.

| Figure | Additional schema | Chapters |
|---|---|---|
| 14 | [Fixed-workload theoretical scaling](14.md) | 01,15 |

| 15 | [Logical ring and communication budget](15.md) | 02,10,15 |
| 16 | [Logical clocks and causal edges](16.md) | 03 |

Figures 02–04 revised for DAI-02.01; see [network acceptance](../validation/network-acceptance.md). Rendering and actual flow enforcement remain unverified.

Figure 05 distinguishes future platform service placement from the initial disposable reference profile in [Chapter 06](../chapters/06-kubernetes-k3s.md).

| 17 | [Transactional outbox and failure window](17.md) | 07,16 |
| 18 | [Build and visual verification sequence](18.md) | 06,07,17 |

See the [visual capture register](../walkthrough/README.md). Schematics are not screenshots.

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
