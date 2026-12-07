# Cluster acceptance — DAI-03.01

All cases NOT RUN. Use an authorized disposable Linux VM, pinned release and approved immutable test images. Document OS, kernel, architecture, VM snapshot, firewall, exact commands/outputs, UTC timestamp, image IDs, logs/hashes and reviewer. No real workload or private infrastructure records.

| ID | Test | Required observation |
|---|---|---|
| K01 | Verify artifact SHA-256 against lock for selected architecture; inspect release/advisories | Exact match, provenance reviewed, no unresolved blocking advisory |
| K02 | Inspect host and ranges, check exact binary version and CLI flags | Supported configuration and nonoverlapping CIDRs |
| K03 | Start single server and query readiness | API ready; intended node Ready; expected system pods healthy |
| K04 | Inspect Services, listeners and config permissions | No unexpected externally exposed ports; kubeconfig mode 0600 |
| K05 | Server dry-run/apply namespace and policies | Correct namespace and versioned Restricted enforcement |
| K06 | Submit server-dry-run Pod with privileged or root settings | Admission rejects it; no actual privileged workload |
| K07 | Use approved synthetic client to query allowed DNS | Approved name resolution succeeds; verify intended resolver |
| K08 | With a controlled live listener and valid positive control, attempt unauthorized namespace ingress/egress | Disallowed paths denied; DNS exception remains scoped |
| K09 | Run approved digest-pinned nonroot arithmetic Job | Complete before deadline; exact fixture=42; no token mount |
| K10 | Submit a bounded synthetic unschedulable resource request | Pending with resource-fit reason; no claim of actual usage |
| K11 | Restart server in disposable VM after preserving evidence | Expected API/namespace recovery; document single-server downtime |
| K12 | Rehearse snapshot restore or clean rebuild, compare declared configuration | Recovery completes within recorded time; prior data preserved where required |

Multi-node, dual-stack and HA tests are additional gates, not covered by this single-server profile. A dead listener or successful API apply cannot establish NetworkPolicy enforcement. Do not weaken controls to pass tests.

## Controlled network exercise

K07–K08 use the same reviewed digest-pinned image as the arithmetic Job, provided it supports Python 3 sockets and the declared nonroot security context. This section is a procedure specification, not observed cluster execution. Use only temporary synthetic Pods, no real data or external targets. Preserve all existing policy. The operator must approve the temporary test-only exceptions and review exact object names before creation; remove them and verify default denial before concluding. If the image or test scope is unavailable, mark BLOCKED.

1. In dai-lab create two bounded, Restricted-compliant Pods named net-client and net-listener by copying the Job's pod spec (same image, Never pull, no token, nonroot UID/GID, seccomp, dropped capabilities, existing resource limits). Give them labels `dai-probe=client` and `dai-probe=listener`, respectively. Replace the client command with `python3 -c 'import time; time.sleep(180)'` and the listener command with `python3 -c 'import socket,time; s=socket.socket(); s.bind(("0.0.0.0",18080)); s.listen(8); s.settimeout(180); exec("while True:\\n c,a=s.accept(); c.close()")'`. Set pod activeDeadlineSeconds to 240, restartPolicy Never. Inspect generated JSON and perform server-side dry-run before create. Retain the actual pod IP of net-listener from `labkubectl -n dai-lab get pod net-listener -o wide`. Do not publish any port or use hostNetwork.
2. K07: from net-client, use the existing DNS allow rule. Query the actual kube-dns Service IP using UDP and TCP separately. Use an approved DNS client already present in the selected image or the Python standard library to send a DNS query for kubernetes.default.svc.cluster.local (adapt only to the observed cluster domain). Verify matching transaction ID, response code, valid answer and intended resolver. For example, if the reviewed image already includes dig, use `dig @<verified-cluster-dns-IP> kubernetes.default.svc.cluster.local A +time=3 +tries=1` and repeat with `+tcp`. No runtime downloads. Verify the positive response, not just a successful process exit.
3. K08: with both Pods Running, use the following bounded probe from net-client against only the verified listener Pod IP. It returns 0 for connected, nonzero for failure. Record actual errors, not just exit codes.

```sh
: "${LISTENER_IP:?set verified temporary listener pod IPv4 address}"
labkubectl -n dai-lab exec net-client -- python3 -c 'import socket,sys; s=socket.create_connection((sys.argv[1],18080),3); s.close(); print("CONNECTED")' "$LISTENER_IP"
```

4. Under the unchanged default-deny policy, the direct pod-to-pod TCP connection must not succeed. To prove the target is reachable rather than dead, the reviewer may authorize two narrowly scoped temporary NetworkPolicies in dai-lab: one permits egress from only `dai-probe=client` to only `dai-probe=listener` on TCP 18080, the other permits ingress to only `dai-probe=listener` from only `dai-probe=client` on TCP 18080. Both must use podSelector for the subject and same-namespace peer; do not use empty selectors, broad CIDRs or any nonfixture pod. Review server-side dry-run, then apply. Repeat until the authorized positive control succeeds within the declared deadline. With only one of the two exceptions present, verify denial in the other direction (egress or ingress), then verify denial with neither exception present. Use new TCP connections and bounded retries for policy convergence; retain policy state with each result. Do not declare PASS from an initial timeout alone.
5. Repeat the required cross-namespace ingress and egress tests against a separately authorized temporary Restricted namespace with the same approved image, equivalent named fixture Pods, default-deny policies and narrowly scoped temporary positive-control exceptions using combined namespace and pod selectors. Verify the exact same target is reachable during the positive control, then remove the corresponding single direction's exception and verify denial. Preserve DNS and verify it still works. No broad rule, real endpoint or third-party host is allowed. Record any untested direction as BLOCKED. NetworkPolicy does not prove isolation from the resident node or host; verify host controls under G01.
6. Remove only the exact temporary exception policies and newly created fixture Pods/namespaces after separate approval and evidence preservation. Inspect actual remaining policies, verify only default-deny and scoped DNS remain in dai-lab, and repeat a negative probe before removing the client/listener where feasible. No K08 pass if a test exception remains. Do not change or delete the canonical policy manifests.

Reference: [Kubernetes NetworkPolicy semantics](https://kubernetes.io/docs/concepts/services-networking/network-policies/) (additive policy, actual enforcement and convergence) and [Pod Security namespace labels](https://kubernetes.io/docs/tasks/configure-pod-container/enforce-standards-namespace-labels/). Rolling sources do not replace the locked release. These cases require actual authorized execution; all remain NOT RUN.
