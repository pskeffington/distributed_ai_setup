# 18. Operational acceptance, maintenance and release

Status: DRAFT COMPLETE / EDITORIAL REVIEW OPEN, DAI-08.01. All eighteen chapter drafts now exist. This does not establish integrated software, deployment readiness, independent scientific review or formal publication. [Operational register](../operations/README.md), [release acceptance](../validation/release-acceptance.md), [build readiness](../planning/build-readiness.json) and [source crosswalk](../literature/operations-crosswalk.md) are the governing references.

## 18.1 Ownership and evidence

Assign named accountable owners in the restricted operational record before deployment. Separate platform implementation, security approval, independent verification, data governance and release authority. The guide defines roles but appoints no actual people. The [access management register](../security/README.md) governs identity, grants, expiry, review, revocation and break-glass recovery. Never put real credentials or identities into public artifacts.

Maintain an immutable release evidence manifest containing source revision, exact dependency/model identities, configuration hashes, commands, exit statuses, raw results, known defects, relevant policy versions, reviewer decision and date. A test result belongs only to its observed environment and scope. A design, analytical calculation, simulated state transition, executed fixture, integrated lab test and operational acceptance are different evidence levels.

## 18.2 Maintenance cycle

Use the [operational register](../operations/README.md) to track access reviews, dependency/advisory review, backup and restoration, resource saturation, audit failures, and update decisions. Proposed review intervals require operator approval. Set workload-specific service objectives and alert thresholds before production. Monitor job admission, queue age, lease expiry, retry exhaustion, broker lag, storage capacity, artifact verification, identity revocation, latency, errors and recovery cut. A green dashboard is not evidence of authorization, data integrity or recoverability.

NIST final SSDF v1.1 and its AI-specific community profile (STD-012–013) provide high-level secure development guidance. Use them to structure dependency and model provenance, reviewed builds, vulnerability response and correction records. Maintain exact source and package locks, review licenses, provenance and advisories, and test changes in isolation. Do not confuse a scan with absence of vulnerabilities. The v1.2 revision is identified as draft at this review date.

## 18.3 Controlled updates and rollback

Propose a scoped version change; capture baseline and backup cut; verify compatibility, provenance and supported upgrade path; rehearse rollback and restore; test in a disposable profile; obtain independent security and release review; then obtain explicit authorization for deployment. Kubernetes version skew rules (DOC-083) are component-specific and may be narrower for a distribution. Recheck the exact K3s release and supported sequence rather than skipping minor versions or applying generic commands.

Freeze affected admissions during incompatible changes. Preserve idempotency, epoch, fence and revocation history across migration. Do not roll back a database or policy by simply restoring an older file while clients remain active. Rollback must not reintroduce an unsafe configuration or revoked access. Follow Chapter 16 when a restore is required. No auto-upgrade or production apply is authorized by this guide.

## 18.4 Incident response

NIST SP 800-61 Rev.3 (STD-014) integrates incident response into cybersecurity risk management. Define detection, containment, evidence preservation, investigation, recovery and lessons learned. For unauthorized access, isolate the affected service, revoke its grant and credential, fence active attempts, protect redacted evidence, determine affected data and restore only after independent approval. For data corruption or uncertain job state, stop affected admissions and reconcile authoritative history and immutable artifacts. Use the separate recovery path and the Chapter 16 recovery incarnation. Never repeat ambiguous external effects automatically.

## 18.5 Editorial and publication acceptance

The guide is a technical draft, not a paper claiming an operational distributed AI system. Audit source identities, passage locators, mathematical assumptions, citation corrections, relative links and every figure's caption. Preserve distinction between primary papers, standards, implementation documentation and visual references. Verify rendering on desktop and mobile, text contrast, accessibility, equations and screenshot rights. Original schematics and measured fixture data are not actual deployment screenshots. Do not publish a formal edition until independent editorial review and explicit release approval.

At this revision all thirteen deployment stage gates remain unaccepted and five dependency-lock blockers remain. All 42 runtime capture checkpoints are pending. No actual production release, live deployment, independent security certification or peer-reviewed publication is represented. The static audit covers navigation and source-record inventory, not external URL availability, reference truth, comprehensive secret scanning or runtime behavior. [Release acceptance](../validation/release-acceptance.md) separates draft completeness from publication and deployment decisions.

## 18.6 Next engineering work

Close the [implementation backlog](../planning/implementation-backlog.md) in dependency order. First reproduce the offline fixtures in a clean approved environment, reconcile exact hashes and toolchains, then resolve dependency and isolated network gates. Implement the authenticated job/approval authority and recovery incarnation before integrating MCP, artifacts and models. Independently verify real service boundaries before any multi-site pilot.

**Related figures:** [Figure 12](../diagrams/12.md) · [Figure 25](../diagrams/25.md) · [Figure 28](../diagrams/28.md) · [Figure 29](../diagrams/29.md) · [Figure 30](../diagrams/30.md)

---

[Previous: 17](./17-reference-implementations.md) · [Contents](../README.md) · [Source index](../literature/README.md)
