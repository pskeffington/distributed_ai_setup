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
