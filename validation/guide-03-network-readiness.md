# GUIDE-03 — Network operator procedure

Date: 2026-12-07. Baseline: `60d85efdbc0d35ed2fbd1f951a82d8de73cf37c019dd34acca9c02451a2320db`.

Scope: existing Chapter 4 F01–F11 contract, N01–N14 network acceptance, existing single-site deployment. No changes to architecture, lock files, gate states or actual equipment.

Added the staged [UniFi walkthrough](../walkthrough/home-lab-network.md), physical port worksheet, version-specific vendor navigation, recovery checks, controlled TCP probe, dual-stack/DNS/egress review and visual evidence checklist. Inspected seven official vendor documents (three existing plus four supplemental) and recorded locators in the [source crosswalk](../literature/network-crosswalk.md). Upstream illustrations are not project execution evidence.

Identified a gate-sequencing issue: N12 requires an actual enrolled worker and job claim path while G01 precedes the integrated worker gate. Other N03–N05 actual application checks also require service provisioning. The guide records unavailable checks as BLOCKED and requires build/security reviewer reconciliation before any gate acceptance. No waiver or gate dependency change made.

Verification scope: static document and existing contract review only. No access to a gateway, switch, approved test endpoints or physical network. No firmware/OS versions selected, no network changes, no network probes performed, no authentic screenshots, no restore or independent review. G01 remains NOT RUN.

Next owner: network/security reviewer to confirm target hardware, firmware and authorized topology. The staged acceptance timing correction below is prepared for independent review. Next authoring pass: GUIDE-04, existing Docker/Compose acquisition and startup.

## GUIDE-03a — Sequencing correction

Baseline: `84d95ad2b7371b4f8f944de6e096a5d1ae4e8e550ced054711525bf2985f6e2f`. The original design issue is resolved in the acceptance contract, not in a deployed system. The machine-readable register and canonical network/access protocols now allocate stage-specific subchecks. G01 validates transport and recovery; G05 validates actual authority; G06 validates actual worker reconnect/claim denial and fencing; G10 repeats integrated controls; G11 repeats failure-time controls; G12 reviews all evidence. N12 has no G01 requirement. No N01–N14 or AC01–AC12 case removed and no gate dependency or state changed.

Static verification: 13 existing gates; unchanged dependency edges and states; graph acyclic; all 14 network and 12 access case IDs covered, all assigned stages reachable at G12, and N12 assigned to G05/G06/G11 with G01/G05 preceding G06. No live tests, independent security review or deployment authorization. The existing preflight is not a validator of the new case-level schedule or runtime evidence.
