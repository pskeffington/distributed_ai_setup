# 14. Identity, authorization and zero trust

Status: DESIGNED / offline policy predicate checked. DAI-05.03. [Access control management register](../security/README.md) is the canonical operational contract; [policy catalog](../security/access-policy.json) is the machine-readable synthetic reference. No live access changes or production security claim. See the [access-control source crosswalk](../literature/access-control-crosswalk.md).

## 14.1 Central governance, distributed enforcement

Use an identity provider for human authentication, a separate workload identity issuer for services, a versioned policy and grant authority, and enforcement points at each protected service. NIST SP 800-207 (LIT-005, §2.1, pp. 6–7) rejects implicit trust based on network location. The guide uses RBAC for coarse roles and attribute/relationship checks for tenant, object ownership, current job assignment, generation/fence, credential expiry and approval. A VPN, certificate or Kubernetes namespace alone grants no application permission. The source's §3, pp. 9–10 and Fig. 2 distinguish policy decision, administration and enforcement functions. The service-level mapping in this chapter is a guide-derived design; it is not an implementation of every NIST tenet or evidence of compliance.

Central management must not become a universal shared administrator credential. Use separate principal identities and service-specific credentials. Each enforcement point checks current policy and authoritative attributes before a protected operation. Deny unknown, stale, revoked or unavailable policy; no permissive cached fallback. Require independently controlled rescue access, not an application bypass. [Figure 25](../diagrams/25.md).

## 14.2 Role and permission matrix

| Role | Identity type | Permitted actions | Scope |
|---|---|---|---|
| requester | human | job.read, job.submit, job.cancel | own |
| tenant_reviewer | human | job.read, artifact.read, approval.review | tenant |
| access_admin | human | grant.propose, grant.revoke | tenant |
| security_reviewer | human | grant.approve, audit.read | tenant |
| platform_operator | human | platform.inspect, platform.change | platform |
| auditor | human | audit.read | tenant |
| agent | workload | job.read, job.submit | own |
| worker | workload | job.claim, job.renew, artifact.fetch, artifact.stage, job.commit | assignment |
| publisher | workload | dispatch.publish | assignment |
| dispatcher | workload | ledger.transition | assignment |
| artifact_service | workload | object.create, object.read | assignment |
| backup_service | workload | backup.write | assignment |


No role inherits all other roles. Platform administration does not confer data access. Access administrators propose and revoke grants, independent security reviewers approve, and the authority applies reviewed changes. No self-approval, self-grant or autonomous agent privilege elevation. Human and workload roles must not share principals. Tenant reviewers read authorized tenant objects only; resource ACLs can further restrict access. Agent actions are delegated by an authorized human with a specific scope, time and task; not an independent unrestricted account. Worker grants are limited to current assignment, approved operation and artifact set. Publisher, dispatcher, artifact and backup services have separate service identities. The table is a baseline ceiling, not sufficient authorization on its own.

## 14.3 Identity lifecycle

Enroll through a verified human or workload identity, approve the exact grant and resource scope, issue expiring credentials, record ownership and review date, test least privilege, then activate. For privileged humans require phishing-resistant MFA and separate elevated identity. For workloads use short-lived mTLS or audience-scoped credentials; SPIFFE/SPIRE are candidates for automating attestation, issuance and rotation, subject to platform and version verification. Do not reuse human tokens between services. Revoke grants and disable identities centrally, propagate to gateways, broker, cluster and storage, close active sessions as supported, invalidate assignments and approvals, and fence outstanding attempts. Define and test revocation propagation bounds, including partition and cached credentials. Short-lived credentials alone do not ensure immediate revocation.

## 14.4 Enforcement by layer

| Layer | Enforcement | Required negative check |
|---|---|---|
| UniFi / overlay | Chapter 4 zone rules; explicit peer and route policy | Guest/worker cannot reach admin or direct storage; IPv4/IPv6 and DNS bypass denied |
| Human IdP | Verified identity and MFA, conditional/session policy | Disabled user and wrong audience rejected |
| Kubernetes | Namespace Roles/RoleBindings; dedicated ServiceAccounts; minimal verbs; disable token automount if unused | No secrets, exec, role binding or cluster-admin unless specifically approved |
| MCP gateway | Per-request token validation, tool scope, argument and approval validation | No arbitrary command or cross-tenant tool call |
| Dispatcher | Tenant/object predicates, assignment, current generation/fence, transactional approval | Stale worker and duplicate approval denied |
| JetStream | Narrow publish/subscribe grants and tenant/account boundaries | Unauthorized subject, control API and reply access denied |
| Artifact service | Scoped object capability, exact byte/version and lease | Direct backend and other-tenant object denied |
| Database | Separate restricted service roles, no direct worker connection | Worker cannot alter ledger or grant permissions |
| Backup/audit | Separate writer, recovery and reviewer access | Normal service cannot erase protected evidence or restore over source |

Kubernetes RBAC is additive; avoid wildcard grants and review escalation via workload creation, secrets, bind/escalate/impersonate, node access and service accounts. Do not presume a namespace isolates hostile workloads. NATS permissions must cover exact required JetStream subjects including reply and acknowledgment paths, not blanket wildcards. Never let a model construct a new access policy or authorize itself. Network rules are necessary but not sufficient for object permissions.

## 14.5 Management and verification

Follow [access management runbook](../security/README.md) for request, approval, provisioning, review, revocation and emergency recovery. Maintain the restricted real grant register outside the public guide; templates contain no personal information. Log decision ID, principal ID, tenant, action, object reference, grant/policy version, outcome, reason and correlation ID without secrets or raw data. Protect audit and backups independently. During policy or audit failure stop protected admissions; define bounded handling for in-flight work and safe read exceptions only after explicit review.

The [offline fixture](../examples/access-control/README.md) evaluates 27 finite cases using prevalidated synthetic attributes; it does not authenticate credentials, enforce actual network or cluster policies, issue grants, consume approvals, write audit records or query real objects. The [acceptance protocol](../validation/access-control-acceptance.md) gates any implementation. Prior network, worker, MCP and storage gates remain mandatory.

**Related figures:** [Figure 02](../diagrams/02.md) · [Figure 04](../diagrams/04.md) · [Figure 10](../diagrams/10.md) · [Figure 11](../diagrams/11.md) · [Figure 19](../diagrams/19.md) · [Figure 23](../diagrams/23.md) · [Figure 24](../diagrams/24.md)

---

[Previous: 13](./13-distributed-storage.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 15](./15-performance.md)
