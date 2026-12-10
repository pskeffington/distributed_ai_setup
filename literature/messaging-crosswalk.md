# DAI-03.02 — Messaging, database and setup evidence

Reviewed 2026-12-06. Implementation documentation and visual references, not new research papers. LIT-010/012 remain the ordering and replicated-state literature anchors. No source below establishes the complete proposed job protocol. Rolling documentation must be reconciled to installed versions. No downloaded container images or runtime tests.

| ID | Source | URI | Locator | Evidence boundary |
|---|---|---|---|---|
| DOC-022 | NATS Server v2.15.3 release | https://github.com/nats-io/nats-server/releases/tag/v2.15.3 | Release record | Stable reference version; not a security clearance |
| DOC-023 | NATS JetStream publishing | https://docs.nats.io/learn/jetstream/publishing | Stored versus delivered; Avoiding duplicate writes | PubAck is storage, Nats-Msg-Id deduplication is bounded by a window |
| DOC-024 | NATS pull consumers | https://docs.nats.io/learn/jetstream/pull-consumers | Pull consumer guide | Pull-based work dispatch; exact client version and behavior require testing |
| DOC-025 | NATS delivery and acknowledgment | https://docs.nats.io/learn/jetstream/delivery-and-acknowledgment | Delivery and acknowledgment | Delivery/acknowledgment distinct from durable application result |
| DOC-026 | PostgreSQL 18.7 release | https://www.postgresql.org/about/news/postgresql-187-1712-1616-1520-1425-and-19-rc-2-released-3442/ | 2026-11-12 release announcement | Supported 18-series patch baseline; recheck advisories |
| DOC-027 | PostgreSQL 18 INSERT | https://www.postgresql.org/docs/18/sql-insert.html | ON CONFLICT clause | Unique constraints support deduplicated admission |
| DOC-028 | PostgreSQL 18 SELECT | https://www.postgresql.org/docs/18/sql-select.html | The Locking Clause | Row locks; SKIP LOCKED suitable for queue-like access, not a consistent general view |
| DOC-029 | PostgreSQL 18 date/time functions | https://www.postgresql.org/docs/18/functions-datetime.html | Current date/time | clock_timestamp differs from transaction-start time |
| DOC-030 | PostgreSQL 18 transactions | https://www.postgresql.org/docs/18/tutorial-transactions.html | Transactions | Atomic database update and outbox record; no atomic broker transaction |
| DOC-031 | PostgreSQL official container image | https://hub.docker.com/_/postgres | 18.7 tags; PGDATA; Docker Secrets | 18-series volume at /var/lib/postgresql; _FILE password option |
| DOC-032 | NATS official container image | https://hub.docker.com/_/nats | Supported tags | 2.15.3-alpine candidate; digest selection pending |
| DOC-033 | Docker Engine installation | https://docs.docker.com/engine/install/ | Install | Distribution-specific installation; versions must be recorded |
| DOC-034 | Docker Compose quickstart | https://docs.docker.com/compose/gettingstarted/ | Steps 2, 3, 5 | Service lifecycle, readiness, named volumes |
| DOC-035 | Docker Compose secrets | https://docs.docker.com/compose/how-tos/use-secrets/ | Manage secrets securely | File-backed secret mounts; not a complete secret vault |
| DOC-036 | Docker Compose interpolation | https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/ | Interpolation | Required variable syntax; independent digest check needed |
| DOC-037 | Docker Desktop Containers view | https://docs.docker.com/desktop/use-desktop/container/ | Toolbar and grid; Logs; Inspect | Container inspection and Compose grouping |
| DOC-038 | Docker Desktop Kubernetes view | https://docs.docker.com/desktop/use-desktop/kubernetes/ | Enable Kubernetes; Dashboard view; Verify installation | Development cluster creation, provisioner choices and context verification |
| VIS-001 | Docker Desktop Kubernetes setup (Docker, 2025-01-07) | https://www.docker.com/blog/how-to-set-up-a-kubernetes-cluster-on-docker-desktop/ | Figures 1–2 | Historical upstream visual references; not current UI or project evidence |
| VIS-002 | Docker Desktop 4.21 (Docker, 2023) | https://www.docker.com/blog/docker-desktop-4-21/ | Figures 2–3 | Historical build list and log screenshots; not project evidence |

## Claim mapping

| ID | Section | Sources | Supported relationship |
|---|---|---|---|
| JOB-C01 | 07 §7.1 | DOC-023–025 | Delivery is not computation or durable commit |
| JOB-C02 | 07 §7.2 | DOC-027,DOC-030 | Unique admission and outbox in one DB transaction |
| JOB-C03 | 07 §7.3 | DOC-028–029 | Authority row lock and fresh time for fencing |
| JOB-C04 | 07 §7.4 | DOC-023,DOC-025 | Stable dispatch message ID; bounded broker dedupe; retry remains application concern |
| JOB-C05 | 07 §7.5 | LIT-012, DOC-030 | Conceptual support only; no distributed atomic commit or HA claim |
| JOB-C06 | 07 §7.6 | DOC-022,DOC-026,DOC-031–032 | Candidate stable version tags; immutable image digests required |
| JOB-C07 | walkthrough | DOC-033–038,VIS-001–002 | UI and CLI procedures, historical screenshots labeled separately |

All state-transition code is a guide-derived design and requires independent PostgreSQL and NATS failure tests. Visual sources remain hosted by their publishers; no third-party screenshot redistribution rights are asserted.

## GUIDE-04 operator procedure references

Reviewed 2026-12-07. Rolling documentation is not a release pin. The existing source register remains intact. The [Compose operator runbook](../examples/compose/README.md) uses these official references:

| Reference | Locator / application |
|---|---|
| [Engine Ubuntu install](https://docs.docker.com/engine/install/ubuntu/) | Specific-version installation and repository procedure |
| [Desktop macOS install](https://docs.docker.com/desktop/setup/install/mac-install/) | Architecture-specific installers and system requirements |
| [Linux post-install](https://docs.docker.com/engine/install/linux-postinstall/) | Docker group privilege warning |
| [Buildx imagetools inspect](https://docs.docker.com/reference/cli/docker/buildx/imagetools/inspect/) | Registry manifest and platform descriptors |
| [Image pull](https://docs.docker.com/reference/cli/docker/image/pull/) and [inspect](https://docs.docker.com/reference/cli/docker/image/inspect/) | Digest-based pull, platform and local image metadata |
| [Compose config](https://docs.docker.com/reference/cli/docker/compose/config/) and [up](https://docs.docker.com/reference/cli/docker/compose/up/) | Quiet validation, resolved identities and no automatic pulls |
| [Compose networks](https://docs.docker.com/reference/compose-file/networks/) | Internal network isolation; privileged host access excluded from claim |
| [PostgreSQL image documentation](https://github.com/docker-library/docs/blob/master/postgres/content.md) | PostgreSQL 18+ parent volume location |
| [Compose stop](https://docs.docker.com/reference/cli/docker/compose/stop/) | Stop without removing containers |

No installer or image bytes acquired, no exact version approved and no runtime observations made.
