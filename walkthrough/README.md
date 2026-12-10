# Illustrated build walkthrough

The guide distinguishes three visual evidence classes: publisher-hosted screenshots, original schematic illustrations, and project-owned runtime captures. Only the last category can support lab execution evidence. No live Docker/Kubernetes runtime was available during authoring. This walkthrough links authentic upstream visual references without copying their images into the repository. Older screenshots may differ from current controls; follow current official documentation for actions.

For a first small home lab, start with the [foundations-to-deployment walkthrough](home-lab.md), then use the existing visual checkpoints below. It follows the same reference stack and acceptance gates.

For physical cabling, VLAN configuration and policy verification, see [home lab network build](home-lab-network.md). Its visual checkpoints link upstream UniFi references and require actual private captures under N01–N14. None have been captured yet.

## A. Docker installation and image inspection

1. Select [Docker Engine for the supported Linux distribution](https://docs.docker.com/engine/install/) or [Docker Desktop](https://docs.docker.com/desktop/) for a supported development OS. Record installed versions. Use a dedicated authorized development environment, not an existing production context.
2. Open Desktop, if used, and select Images to inspect the approved digest and platform. See [Images view](https://docs.docker.com/desktop/use-desktop/images/). Do not run an arbitrary image by tag.
3. To learn the build interface, see Docker's [Builds view screenshots, Figures 2 and 3](https://www.docker.com/blog/docker-desktop-4-21/) (2023, historical UI). Figure 2 shows build listings and Figure 3 build logs. They are upstream examples, not captures of this project.
4. Use the [Compose service procedure](../examples/compose/README.md) to validate, start, inspect and stop the broker and database. CLI works without Desktop. In Desktop select Containers, expand the dai-messaging-lab project, then select a service and open Logs or Inspect. See [Containers view reference](https://docs.docker.com/desktop/use-desktop/container/). Check health, intended digest, logs, and absence of host port mappings. Running status alone is not a pass.

## B. Kubernetes development UI

Docker Desktop Kubernetes is an optional development profile, distinct from the pinned K3s Linux server. Do not apply its setup to K3s or infer CNI/network policy equivalence.

1. Open Dashboard → Kubernetes → Create cluster, according to [current Docker Desktop documentation](https://docs.docker.com/desktop/use-desktop/kubernetes/#enable-kubernetes). Select an approved provisioning mode. The kind mode supports version and node selection, while kubeadm has a Desktop-selected version. Confirm compatible image store, resources and versions before Create.
2. For authentic historical screenshots, see [Docker's January 2025 tutorial, Figures 1 and 2](https://www.docker.com/blog/how-to-set-up-a-kubernetes-cluster-on-docker-desktop/). The tutorial shows the older Settings-based activation and status display. It is not the current Create cluster workflow and must not be used as a version pin.
3. Confirm that the selected context and cluster are the intended disposable development environment. Run read-only commands with the explicit Docker Desktop context only if that context was verified:

```sh
kubectl config current-context
kubectl --context docker-desktop version
kubectl --context docker-desktop get nodes
kubectl --context docker-desktop get pods -A
```

The Kubernetes view can display namespace-scoped resources. Verify version and Ready state, then inspect pods and services. Stop before applying any manifest if context, Kubernetes version or network enforcement differs from the selected test profile. Never reset an existing cluster to reproduce a screenshot.

## C. K3s Linux reference path

Follow the [pinned K3s runbook](../examples/k3s/README.md) instead of the Desktop cluster setup. Capture artifact hash verification, server startup, node and system pod readiness, scoped namespace creation, NetworkPolicy apply and synthetic job output. A command example or expected output is not a screenshot. Do not include kubeconfig contents, tokens, IP addresses identifying actual infrastructure or unredacted logs in published images.

## D. Capture register

| Capture ID | Required view | Evidence to retain | Status |
|---|---|---|---|
| CAP-01 | Docker version and context | Engine/Compose version and disposable context confirmation | Pending |
| CAP-02 | Images/Inspect | Approved immutable image digest and platform | Pending |
| CAP-03 | Compose validation and services | Config validation, service states, no published ports | Pending |
| CAP-04 | Container Logs | Broker startup and PostgreSQL readiness, sanitized | Pending |
| CAP-05 | DB smoke fixture | Actual SQL notice and exit status | Pending |
| CAP-06 | Desktop Kubernetes Create screen | Provisioner, version and node selection | Pending, optional profile |
| CAP-07 | Desktop Kubernetes dashboard | Verified context and Ready nodes/pods | Pending, optional profile |
| CAP-08 | K3s asset verification | Hash check results and pinned version | Pending |
| CAP-09 | K3s cluster readiness | Node and system pod state | Pending |
| CAP-10 | Namespace and policy | Policy apply plus negative and positive enforcement evidence | Pending |
| CAP-11 | Synthetic Job | Completed state, logs, digest and exit status | Pending |
| CAP-12 | Recovery | Stop/restart/restore result and post-recovery check | Pending |

Store future project-owned redacted PNGs under walkthrough/captures/ with a stable capture ID and metadata: UTC timestamp, software version, exact commit, profile, command/test ID, image hash, result and reviewer. Capture actual windows at readable scale; do not fabricate or cosmetically alter terminal output. Record missing or failed captures rather than substituting a mockup. Check redaction and redistribution permissions before committing. See [Figure 18](../diagrams/18.md) for the original build sequence, not a screenshot.

## E. Worker verification checkpoint

[Worker fixture procedure](../examples/worker/README.md): run `python3 examples/worker/worker_fixture.py` on the intended authorized development host. CAP-13 — actual TLS/notification/capability test transcript is [available](../validation/evidence/worker-fixture.txt) (seven passing offline tests). A project-owned terminal screenshot is not available. Capture the actual output window when a graphical test environment is available; retain source hash, toolchain and exit evidence. CAP-14 — authenticated broker/worker startup and durable synthetic result remains pending. No image mockup is substituted for runtime evidence.

## F. Inference serving and benchmarking

Follow [serving preparation](../examples/inference/README.md). Use [official vLLM Docker instructions](https://docs.vllm.ai/en/stable/deployment/docker/) and [upstream performance dashboard](https://docs.vllm.ai/en/stable/benchmarking/dashboard/) as publisher-hosted visual/procedural references. CAP-15 — approved runtime image/model identity and actual readiness screen; CAP-16 — bounded request and resource measurements; CAP-17 — benchmark dashboard with raw run IDs and errors. All three captures pending. The [analytical fixture output](../validation/evidence/inference-analytical.json) is text evidence, not a model-serving screenshot.

## G. Parallel training setup and verification

[CPU DDP procedure](../examples/parallelism/README.md) uses version-specific [torchrun instructions](https://docs.pytorch.org/docs/2.10/elastic/run.html). CAP-18: two-rank CPU gradient output, actual [text transcript](../validation/evidence/ddp-fixture.txt) available; screenshot pending. CAP-19: approved container/accelerator and device allocation screenshot, pending. CAP-20: measured collective and pipeline profiling trace, pending. For original scholarly visual references, consult [Megatron-LM Figures 3–4](https://arxiv.org/pdf/1909.08053v4#page=4) and [GPipe Figure 2](https://proceedings.neurips.cc/paper_files/paper/2019/file/093f65e080a295f8076b1c5722a46aa2-Paper.pdf#page=3). These are publisher figures, not project screenshots. No personal system details or fabricated captures.

## H. Federated training setup

Use the [official Flower strategy tutorial](https://flower.ai/docs/framework/tutorial-series-use-a-federated-learning-strategy-pytorch.html) for version-sensitive procedure examples and the [federated fixture guide](../examples/federated/README.md). CAP-21: approved simulator/runtime, partition manifest and coordinator configuration; CAP-22: actual round and cohort logs, held-out metrics and communication observations; CAP-23: failed-round/dropout recovery. All pending. The original [Figure 22](../diagrams/22.md) is a numerical visualization, not an execution screenshot. Real runtime captures require a reviewed disposable environment and synthetic data only.

## I. MCP Inspector and agent tool setup

The [official MCP Inspector page](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector) includes an authentic upstream screenshot of a tool call and JSON-RPC monitoring sidebar. Follow the [fixture and setup guide](../examples/mcp/README.md) after package approval. CAP-24: actual approved Inspector connection and tool list; CAP-25: actual valid and denied calls with sanitized JSON-RPC results; CAP-26: authenticated network profile, durable job and audit evidence. All pending. [Offline policy output](../validation/evidence/mcp-policy.json) is observed numerical/boolean test evidence, not a screenshot or real MCP exchange. Never capture the per-launch Inspector token or protected resource credentials.

## J. Storage, volumes and recovery

Follow the [storage preparation guide](../examples/storage/README.md). Use [Docker Desktop Volumes view documentation](https://docs.docker.com/desktop/use-desktop/volumes/) for the upstream UI reference and [Kubernetes volume snapshot documentation](https://kubernetes.io/docs/concepts/storage/volume-snapshots/) for CSI setup. CAP-27: actual approved volume/StorageClass/PVC inspection; CAP-28: storage gateway digest and authorization checks; CAP-29: isolated restored database and artifact verification, with recovery cut and duration. All pending. [Actual filesystem test transcript](../validation/evidence/storage-fixture.txt) records seven passing tests, not screenshots. Never capture credentials, presigned URLs or confidential lineage.

## K. Access management

Use the [canonical management register](../security/README.md) and [access acceptance protocol](../validation/access-control-acceptance.md). CAP-30: actual identity and approved grant screen (redacted); CAP-31: effective Kubernetes RBAC and service-level allow/deny; CAP-32: revoked active identity and audited recovery. All pending. Do not capture real identities, credentials or private network details. [Offline predicate evidence](../validation/evidence/access-policy.json) is not an IAM screen.

## L. Performance measurement

[Benchmark harness](../examples/benchmark/README.md) records actual same-host raw timings. CAP-33: authorized network path test output and route profile; CAP-34: approved Docker/K3s resource view and authenticated job trace; CAP-35: fixed-quality model and multi-worker benchmark with raw results. All screenshot captures pending. [Figure 26](../diagrams/26.md) is measured IPC data plus a planned sequence, not a deployed dashboard. No sensitive addresses, credentials or real data in published evidence.

## M. Multi-site recovery

[Recovery preparation](../examples/recovery/README.md). CAP-36: actual approved site-path interruption and denied remote operations; CAP-37: verified isolated restore, current identity policy and fencing evidence; CAP-38: reviewed reopening, recovery timing and restored resources. All pending. [K3s backup reference](https://docs.k3s.io/datastore/backup-restore) and [etcd disaster recovery](https://etcd.io/docs/v3.6/op-guide/recovery/) are version-sensitive procedural references, not project captures. No personal infrastructure records.

## N. Consolidated reference build

Start with [staged reference runbook](../examples/reference/README.md), [dependency register](../planning/dependency-register.md) and [build readiness](../planning/build-readiness.json). CAP-39: actual Compose configuration/service/SQL screens; CAP-40: actual K3s readiness/policy/job screens; CAP-41: integrated authenticated job/result/audit; CAP-42: isolated recovery and stale-attempt denial. All pending. Use the existing publisher-hosted visual references in sections A–M; no fabricated screenshots. The static [preflight evidence](../validation/evidence/reference-preflight.json) is not a deployed system capture.

## O. Edition evidence review

All 42 capture checkpoints remain pending. Before formal release, verify authentic captures in approved disposable environments, record exact command/version/result and redact credentials and private identifiers. Review source permissions for external imagery, accessibility and rendering. [Release acceptance](../validation/release-acceptance.md) distinguishes capture evidence from schematics and test transcripts.
