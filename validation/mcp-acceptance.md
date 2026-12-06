# MCP acceptance — DAI-05.01

| ID | Case | Evidence/status |
|---|---|---|
| MCP-01 | Scoped intent for permitted lookup/submission | PASS — offline predicate |
| MCP-02 | Deny missing, expired, revoked principal or missing scope | PASS — offline predicate |
| MCP-03 | Deny unlisted/prototype tool, invalid arguments, supplied tenant/identity and arbitrary operation | PASS — offline predicate |
| MCP-04 | Deny missing, mismatched, expired or used approval | PASS — offline predicate |
| MCP-05 | Modern discovery, version metadata and unsupported-version errors; legacy handshake if supported | NOT RUN |
| MCP-06 | Actual stdio and HTTP framing, schema/duplicate-key/size validation and bounded concurrency | NOT RUN |
| MCP-07 | OAuth discovery, issuer/audience/signature/expiry and scope, wrong-resource token denial | NOT RUN |
| MCP-08 | Tenant-isolated object lookup, revocation and downstream identity | NOT RUN |
| MCP-09 | Atomic single-use approval and durable job admission under concurrent replay | NOT RUN |
| MCP-10 | Tool output validation, untrusted content handling, SSRF/egress and secret isolation | NOT RUN |
| MCP-11 | Cancellation, lost response, retry reconciliation and bounded failures | NOT RUN |
| MCP-12 | Real Inspector and Docker/K3s setup captures, audit, cleanup and independent review | NOT RUN |

18 finite policy checks grouped into four passing cases; eight runtime/security integration cases unrun. [Observed output](evidence/mcp-policy.json). No claim of MCP compliance or authorization implementation.
