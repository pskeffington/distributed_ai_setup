# 6. Kubernetes and K3s orchestration

Status: DESIGNED / DAI-03.01. Source-linked release selection and configuration examples, not an executed cluster. [Orchestration crosswalk](../literature/orchestration-crosswalk.md).

## 6.1 Orchestration boundaries

Borg (LIT-014, abstract) demonstrates declarative cluster jobs, admission, efficient placement and isolation at large scale. It is a historical design anchor, not evidence of identical Kubernetes semantics or expected performance. Kubernetes schedules pods on nodes and reconciles declared workload state. The application dispatcher separately manages job identities, capability matching, leases, model versions, artifacts and retry semantics from Chapter 3. Do not use pod completion alone as authoritative job commit.

Use one site-local Linux cluster for containerized services. Native macOS workers and remote workers communicate through authenticated job and artifact APIs; they are not Kubernetes nodes. A single-server reference is the initial reproducibility target; a multi-server availability architecture is a separate design and recovery exercise. See [Figure 05](../diagrams/05.md).

## 6.2 Placement model

DOC-018 documents filtering feasible nodes and scoring those remaining before binding. A simplified guide-derived feasibility condition for a workload w on node i is

$$r_{w,k} \le A_{i,k}-\sum_{j\in J_i} r_{j,k} \quad \text{for every modeled resource } k.$$

Here A is allocatable capacity, J is previously admitted workloads, and r is the declared request in compatible units (CPU millicores, memory bytes, accelerator count). Nonnegative capacity and requests are assumed. This is only a resource filter illustration, not the scheduler implementation: taints, affinity, topology, volume constraints, extended resources and other policy filters also matter. Requests are not measured utilization. For a node with 4000m CPU and 8192 MiB allocatable, existing requests of 2500m and 6144 MiB leave 1500m and 2048 MiB. A 1000m/1536 MiB request fits the illustrative filter; a 1000m/3072 MiB request does not. Reserve platform headroom and measure actual memory/CPU and accelerator behavior.

## 6.3 Reproducible release baseline

Select K3s v1.36.7+k3s1 (released 2026-12-02), Kubernetes v1.36.7, amd64 and arm64, based on DOC-013/014. This is a reference pin, not a guarantee of current security or support at a future deployment date. [Release lock](../examples/k3s/versions.lock.json) records published binary/image archive hashes, bundled components and the unresolved workload image digest. Verify advisories, artifact origin, exact hashes, OS and dependencies before execution.

The initial cluster uses Flannel VXLAN, default single-server SQLite, encrypted secrets at rest, protected kubeconfig, explicitly disabled unused ingress/load-balancing/storage provisioners, and an IPv4-only pod/service configuration. The physical network still requires IPv6 egress controls where IPv6 is available. No implicit production dual-stack or HA claim. [Configuration](../examples/k3s/config.yaml) and [disposable procedure](../examples/k3s/README.md) specify installation without a remote shell pipeline. No existing host changes permitted by the example.

## 6.4 Workload isolation and services

Use a dedicated workload namespace with Pod Security Admission enforcing Restricted v1.36 (DOC-020). Default-deny ingress and egress policy plus scoped DNS is the initial baseline (DOC-019, DOC-021). Rules are additive; a permissive policy can expand allowed traffic. Validate actual CNI enforcement independently, including DNS and cross-node traffic when later testing multiple nodes. Host networking, node services and native workers need separate firewall and identity controls.

Do not deploy NATS, PostgreSQL, storage, MCP or observability in this pass; later chapters introduce pinned services and precise policy grants. CoreDNS is retained. Traefik and ServiceLB are disabled to avoid unsolicited external exposure, and dynamic local storage is disabled until persistence and backup semantics are designed. Application containers use immutable approved images, restricted privileges and explicit requests/limits. The arithmetic job has no external data, API token or network dependency. Its image must be selected and imported by digest before execution.

## 6.5 Acceptance

The [cluster acceptance protocol](../validation/cluster-acceptance.md) requires artifact hash verification, API and DNS readiness, negative admission, positive and negative policy tests, resource placement, fixture completion and recovery. Separate repository checks, server-side dry-run, lab execution and production acceptance. No tests in a cluster were run. Multi-node and dual-stack profiles, image selection, platform-specific validation, storage and recovery are follow-on gates.

## 6.6 Visual setup walkthrough

See the [Docker and Kubernetes visual walkthrough](../walkthrough/README.md). Publisher-hosted historical screenshots are identified by source and date. Actual K3s runtime captures remain pending; the optional Docker Desktop cluster is not equivalent to the pinned K3s profile.

**Related figures:** [Figure 13](../diagrams/13.md) · [Figure 18](../diagrams/18.md)

---

[Previous: 05](./05-private-overlays.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 07](./07-messaging-job-scheduling.md)
