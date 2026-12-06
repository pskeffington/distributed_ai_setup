# IMP-01b — Repository-tree preflight and dependency preparation

Status: PARTIAL / G00 and G02 remain open. Baseline 7facab8125236fa371865868738c7b2dcb28c4506b06b9b5f71dff026135598a. Direct Git access still failed DNS resolution. Four input/source files were reconstructed and verified against baseline SHA-256 Git blob IDs. All eleven retained IMP-01 execution log hashes matched the earlier record. Twelve distinct gate evidence paths were fetched from the baseline connector and their reported blob IDs matched the repository tree. This is not a full local checkout or independent reproduction.

## Defect and correction

REJECT (original preflight self-test, baseline above): a hard-coded expectation of 18 blockers fails when one dependency lock is legitimately resolved. Reproduced under Node 22.16.0 by executing the original inspect/selfTest functions with a tree membership predicate and one synthetic digest: 17 blockers, error "baseline remains blocked". The corrected test separates the current baseline from synthetic unresolved and resolved lock cases. Synthetic hashes are test-only and never written into the committed dependency locks.

An explicit opt-in tree-inventory mode reads three local JSON inputs and verifies their SHA-256 Git object IDs against the supplied inventory. Evidence paths are checked for membership in that inventory, not on the local filesystem. The inventory must be obtained from a trusted connector at the declared revision; the tool does not authenticate it or validate evidence contents. Ordinary mode retains filesystem checks. Both modes always report ready=false. This is a static verification aid, not deployment authorization or an alternative to independent clean checkout.

| Actual CLI case | Exit | Result |
|---|---:|---|
| Tree self-test | 0 | 13 checks passed |
| Tree normal | 2 | 13 gates + 5 unresolved lock blockers |
| Incomplete local filesystem | 1 | Correctly invalid |
| Tampered lock bytes | 1 | Rejected |
| Synthetic resolved lock with corresponding synthetic inventory | 0 | 13 checks passed, 17 blockers |
| Missing evidence entry | 1 | Rejected |
| Malformed inventory revision | 1 | Rejected |

[Observed self-test output](evidence/imp-01b-preflight.json) | [Verification record and raw-output hashes](evidence/imp-01b-record.json) | [Baseline inventory](evidence/imp-01b-tree.json). The inventory describes the parent revision, not the amended readiness register. Do not use it as current evidence after modifying any inputs; regenerate at the exact new revision. The new preflight source was tested against the hash-verified parent inputs.

## IMP-02 preparation

PostgreSQL 18.7 and NATS 2.15.3-alpine remain documented official image candidate tags. No full digest was retrieved: the public tag listing exposes abbreviated values and direct Hub API access failed. Retain null digests and all other unresolved pins. OCI index digest, platform manifest digest and image config digest are distinct identifiers. Acquire complete index and architecture-specific descriptors in an authorized connected environment; verify raw manifest bytes, provenance, licenses and advisories before approval. See [dependency acquisition procedure](../planning/dependency-acquisition.md).

No package installed, image downloaded, runtime service started, gate accepted or permission changed. Independent clean checkout and actual local preflight remain required; preparation of IMP-02 may proceed in parallel but G02 cannot be accepted ahead of G00.
