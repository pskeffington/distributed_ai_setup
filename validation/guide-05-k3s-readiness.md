# GUIDE-05 — K3s operator readiness

Date: 2026-12-07. Baseline: `7493a814ce3708dda5e92a7ae73c775d29561502d4785df94a58719652b3ee6f`.

Scope: R2, G04 and K01–K12. No deployment components, canonical workload manifests, release lock, dependency graph or gate states changed. Extended canonical operator instructions, including temporary diagnostic objects using the same approved workload image rather than an additional service.

## Static source checks

- existing release and Kubernetes version retained: PASS
- four complete publisher hash strings: PASS
- IPv4 CIDRs distinct and DNS within service CIDR: PASS
- protected kubeconfig and secrets encryption: PASS
- unused services disabled: PASS
- restricted namespace version matches: PASS
- deny selects all pods in both directions: PASS
- DNS only, combined selectors and both transports: PASS
- nonroot, no token, no escalation, drop capabilities: PASS
- bounded arithmetic workload: PASS
- no automatic workload pulls or fake approved image: PASS
- G04 remains unaccepted: PASS

Checks use exact connector-fetched lock/config/JSON manifests and readiness register. No binary/archive bytes acquired or verified, workload image selected, cluster installed, dry-run submitted, network test executed, screenshot rendered or independent review completed. The generated commands and temporary Pod procedures require actual execution and version review; they are not validated by the static checks. G04 stays NOT RUN. The controlled cross-namespace exercise still requires operator-generated exact reviewed fixture and policy manifests, and an approved image with DNS diagnostic capability. See [operator runbook](../examples/k3s/README.md), [cluster acceptance](cluster-acceptance.md) and [source supplement](../literature/orchestration-crosswalk.md).

Next owner: platform/QA reviewer for G01/G02, exact artifact checks and K01–K12. Next authoring pass: GUIDE-06 identity and worker enrollment.
