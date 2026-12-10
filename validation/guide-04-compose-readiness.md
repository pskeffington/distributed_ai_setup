# GUIDE-04 — Compose operator readiness

Date: 2026-12-07. Baseline: `ee48b2201756f4a448cbe13dd1e6b899b5c65b880382f66627cc1efc69fc16e5`.

Scope: existing R1 PostgreSQL/NATS smoke configuration and J01–J03. No component, source manifest, SQL fixture, lock file or deployment gate changed. The work extends the canonical procedure rather than adding a parallel stack or duplicate command list.

## Static source checks

- exact two services: PASS
- immutable image variables required: PASS
- never pull: PASS
- no published ports or host network: PASS
- separate internal networks: PASS
- named volumes at intended destinations: PASS
- secret file configured: PASS
- JetStream enabled: PASS
- rollback-only smoke fixture: PASS
- unresolved pins retained: PASS
- G03 remains unaccepted: PASS

These checks were evaluated against the exact connector-fetched manifest, lock, ignore file, smoke SQL and readiness register. They do not execute Compose or SQL. No registry digest retrieved or approved, engine installed, container started, restore attempted, screenshot rendered or independent review completed. Official source links and locators are retained in the [messaging crosswalk](../literature/messaging-crosswalk.md).

Next owner: platform/QA and dependency reviewer to complete G01/G02, then execute J01–J03 with actual evidence. G03 remains NOT RUN. Next authoring pass: GUIDE-05, pinned K3s installation and workload validation.
