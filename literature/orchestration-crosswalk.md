# DAI-03.01 — Orchestration evidence register

Checked 2026-12-06. Research abstract and implementation documentation are different evidence classes. Exact release tag selected for reproducibility; rolling documentation remains subject to change. No paper PDF or executable artifact was independently inspected in this pass. Registry and correction checks remain open.

| ID | Source | Version/type | URI | Locator | Support | Boundary |
|---|---|---|---|---|---|---|
| LIT-014 | Verma, Pedrosa, Korupolu, Oppenheimer, Tune & Wilkes (2015), Large-scale cluster management at Google with Borg | EuroSys proceedings, publisher/author abstract | https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/ | Abstract | Declarative jobs, admission, packing, isolation and failure-aware scheduling | Full methods and independent DOI/correction review pending; no direct implementation equivalence asserted |
| DOC-013 | K3s v1.36 release notes | v1.36.7+k3s1, 2026-12-02 | https://docs.k3s.io/release-notes/v1.36.X | Release table, 1.36.7 row | Kubernetes and bundled component versions | Release selection is a reproducible baseline, not blanket security clearance |
| DOC-014 | K3s release record and assets | v1.36.7+k3s1 | https://github.com/k3s-io/k3s/releases/tag/v1.36.7%2Bk3s1 | Embedded Component Versions; expanded asset list: https://github.com/k3s-io/k3s/releases/expanded_assets/v1.36.7%2Bk3s1 | Four publisher SHA-256 values, binary and uncompressed image archive for amd64/arm64 | No binary downloaded; publisher hashes not independently signed/validated in this pass |
| DOC-015 | K3s Configuration Options | Rolling HTML, checked 2026-12-06 | https://docs.k3s.io/installation/configuration | Configuration File; Value Merge Behavior | Config path and precedence | Check exact binary help before use |
| DOC-016 | K3s Air-Gap Install | Rolling HTML, checked 2026-12-06 | https://docs.k3s.io/installation/airgap | Load Images; Manually Deploy Images; Install K3s | Architecture-specific image import and staged installation | No air-gap guarantee without external network tests |
| DOC-017 | K3s server CLI | Rolling HTML, checked 2026-12-06 | https://docs.k3s.io/cli/server | Critical Configuration Values and server options | Shared CIDRs, CNI, secrets encryption and disabled packaged services | Version-specific flags to be verified on binary |
| DOC-018 | Kubernetes Scheduler | v1.36 documentation | https://v1-36.docs.kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/ | Node selection in kube-scheduler | Filter feasible nodes then score and bind | Does not schedule individual application tasks or guarantee optimal placement |
| DOC-019 | Kubernetes Network Policies | v1.36 documentation | https://v1-36.docs.kubernetes.io/docs/concepts/services-networking/network-policies/ | Prerequisites; behavior of to/from selectors; default policies | Policy requires enforcement; rules additive | No L7 identity or host firewall guarantee |
| DOC-020 | Kubernetes Pod Security Standards | v1.36 documentation | https://v1-36.docs.kubernetes.io/docs/concepts/security/pod-security-standards/ | Restricted | Nonroot, seccomp, capability dropping and privilege escalation constraints | Admission does not establish runtime isolation against every threat |
| DOC-021 | K3s Networking Services | Rolling HTML, updated 2026-12-04 | https://docs.k3s.io/networking/networking-services | CoreDNS; Network Policy Controller; Service Load Balancer | Packaged DNS and network policy controller; default ServiceLB host port exposure | Verify real dataplane; no disabling policy to solve connectivity |

## Claim crosswalk

| ID | Guide section | Sources | Relationship | Limit |
|---|---|---|---|---|
| K8S-001 | 06 §6.1 | LIT-014 | Conceptual ancestry: declarative orchestration and admission/placement | Abstract only; no explicit adoption claim |
| K8S-002 | 06 §6.2 | DOC-018 | Feasible node filter, then score and bind | Separate application-level dispatcher |
| K8S-003 | 06 §6.3 | DOC-013,DOC-014 | Pin published release and component versions, four publisher hashes | Artifact verification at download still required |
| K8S-004 | 06 §6.3 | DOC-015,DOC-017 | Single-server config, aligned CIDRs, protected kubeconfig | Exact binary help and disposable boot required |
| K8S-005 | 06 §6.3 | DOC-016 | Staged architecture-specific image bundle | No claim that archive contains every future workload |
| K8S-006 | 06 §6.4 | DOC-019,DOC-021 | Namespace isolation with additive policies and DNS allowlist | Test positive and negative flows; no blanket host isolation |
| K8S-007 | 06 §6.4 | DOC-020 | Restricted workload admission; nonroot, seccomp, no escalation | Test rejection and actual runtime identity |
| K8S-008 | 06 §6.4 | DOC-021 | Disable unused Traefik/ServiceLB, retain DNS and policy controller | Inspect effective listening ports and Services |
| K8S-009 | 06 §6.5 | NONE | Disposable single-server test design, synthetic jobs and rollback | Design only; no deployment or benchmark |

Existing DOC-011 remains the requirements anchor for Linux architectures and networking. Existing LIT-001 is the task/actor architecture anchor, not proof of Kubernetes placement. See [network crosswalk](network-crosswalk.md). Publisher asset hashes are transcribed in [release lock](../examples/k3s/versions.lock.json). No hash verification of downloaded binaries or software execution has occurred.

## GUIDE-05 operator procedure supplement

Inspected 2026-12-07: [K3s Air-Gap Install](https://docs.k3s.io/installation/airgap) (manual image archive staging), [Import Images](https://docs.k3s.io/add-ons/import-images) (offline tar import and ctr image listing), [Kubernetes Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) (additive policies, combined selectors, policy lifecycle/convergence and resident-node limitation), [Pod Security namespace labels](https://kubernetes.io/docs/tasks/configure-pod-container/enforce-standards-namespace-labels/) (versioned enforcement), and [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) (Restricted constraints). These are rolling official sources, not evidence of locked-release execution. Existing version lock unchanged. See [operator runbook](../examples/k3s/README.md) and [cluster acceptance](../validation/cluster-acceptance.md).
