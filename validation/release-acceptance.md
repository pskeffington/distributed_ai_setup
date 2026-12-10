# Edition and operational release acceptance

| Gate | Evidence | State |
|---|---|---|
| ED01 | Eighteen chapter drafts and direct reader navigation | PASS, static author-side |
| ED02 | Baseline chapter/literature relative links and unique source-record inventory | PASS, scoped static audit |
| ED03 | Consolidated 30-figure atlas and accurate evidence classification | PASS, static source inspection |
| ED04 | Independent primary-source, DOI, correction and mathematical audit | OPEN |
| ED05 | Complete link/anchor sweep, external references and rendered typography/figures | OPEN |
| ED06 | Authentic deployment captures, rights, redaction and accessibility | OPEN (42 planned captures) |
| ED07 | Clean fixture rerun, immutable dependency inventory, all applicable integrated acceptance tests | OPEN |
| ED08 | Independent security and operational review, actual recovery rehearsal | OPEN |
| ED09 | Formal editorial release approval | NOT AUTHORIZED |
| ED10 | Live deployment approval | NOT AUTHORIZED |

[Scoped editorial audit](evidence/editorial-audit.json). The 13-stage [build readiness register](../planning/build-readiness.json) remains unaccepted. Draft completion does not imply publication readiness. Do not mark independent acceptance from this author-side audit. A formal guide edition may describe untested work only if reviewers explicitly approve the scope and labels. Live deployment has separate technical and authorization gates.

IMP-01 follow-up: ED07 remains open. [Actual regression evidence](imp-01-regression.md) does not close the clean-environment or integrated acceptance gates.

IMP-01b: [preflight follow-up](imp-01b-preflight.md) does not close ED07. No clean checkout, dependency approval, independent review or deployment authorization.

ED-PASS-02: [chapter and literature navigation audit](evidence/editorial-pass-02.json) extends the static relative-file and identifier checks to all 18 chapters and 16 baseline literature files. Chapter 1 notation and navigation were corrected. ED04–ED06 remain open; no external-source or rendering acceptance is claimed.

ED-PASS-03: [figure and mathematical typography audit](evidence/editorial-pass-03.json) reconciles all thirty figures and eighteen chapters, adds text alternatives and corrects diagram evidence boundaries. Selected numerical checks and reconstructed MathJax conversions passed. Mermaid rendering, browser visual QA, source locator review and independent accessibility review remain open. ED04–ED06 are unchanged.

ED-PASS-04: [scoped primary-source review](../literature/primary-source-review-04.md) rechecks six LIT identities, NIST and FedProx source pages, and Chapter 01 claim locators. Independent registry/correction checks and the remaining source and rendering audits are open. ED04 and ED05 remain open.

G12 independent review must reconcile every applicable case/gate scope in the [network acceptance schedule](network-acceptance.md) and [access-control schedule](access-control-acceptance.md). No earlier transport result replaces actual service authorization, worker revocation or failure-time retests. Document reviewed conditional nonapplicability only for absent optional features. No mandatory case may remain failed, blocked or unrun.
