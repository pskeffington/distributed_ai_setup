# DAI-05.03 — Access control evidence

Official HTML documentation reviewed 2026-12-06. LIT-005 remains abstract-level; six new records. Rolling documents need exact version review. No compliance certification.

| ID | Source | URL | Locator | Boundary |
|---|---|---|---|---|
| LIT-005 | NIST SP 800-207, Zero Trust Architecture (2020) | https://csrc.nist.gov/pubs/sp/800/207/final | Official abstract; DOI 10.6028/NIST.SP.800-207 | No implicit trust by network location; full-text review remains pending |
| STD-008 | NIST SP 800-63B-4, Authentication and Authenticator Management (2025) | https://pages.nist.gov/800-63-4/sp800-63b.html | Authenticator and verifier requirements; phishing resistance | Guide selects phishing-resistant MFA for privileged humans; no claim of formal AAL compliance |
| DOC-070 | Kubernetes RBAC good practices | https://kubernetes.io/docs/concepts/security/rbac-good-practices/ | Official rolling documentation | Minimize privileges and escalation paths; match v1.36 before deployment |
| DOC-071 | Kubernetes Service Accounts | https://kubernetes.io/docs/concepts/security/service-accounts/ | Official rolling documentation | Distinct workload identities, bounded credentials; deployment checks pending |
| DOC-072 | NATS Authorization | https://docs.nats.io/learn/security/authorization | Permissions are about subjects | Publish and subscribe are separate grants; exact JetStream control/reply subjects require testing |
| DOC-073 | SPIFFE concepts | https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/ | SVID, Workload API and trust bundle | Candidate workload identity lifecycle; not selected or installed |
| DOC-074 | SPIRE concepts | https://spiffe.io/docs/latest/spire-about/spire-concepts/ | Workload registration and attestation | Candidate implementation of workload identity; target support and release pin pending |

The role catalog, review intervals, grant workflow and policy predicate are guide-derived design choices. They are not prescribed by these sources. Cross-layer acceptance requires independent tests. Existing DOC-019, DOC-058–059 and STD-003 cover network policy, MCP auth and TLS; see earlier crosswalks.
