# DAI-05.01 — MCP protocol and authorization crosswalk

Official HTML passages checked 2026-12-06. Selected protocol revision 2026-07-28 is a design pin, not an SDK or package lock. Legacy 2025-11-25 is retained for interoperability comparison. No SDK conformance, OAuth flow, network service or actual Inspector execution verified. Existing LIT-005 is the zero-trust conceptual anchor, not proof of MCP security.

| ID | Source | URL | Locator | Supported boundary |
|---|---|---|---|---|
| DOC-053 | MCP 2026-07-28 specification | https://modelcontextprotocol.io/specification/2026-07-28 | Overview; Base Protocol | Host/client/server; JSON-RPC and modern stateless requests |
| DOC-054 | Versioning and Compatibility | https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning | Protocol Version Negotiation; Backward Compatibility | Per-request version, server/discover, unsupported version error; legacy separate |
| DOC-055 | Base Protocol | https://modelcontextprotocol.io/specification/2026-07-28/basic | Messages; ResultType | Request ID and resultType, metadata and result handling |
| DOC-056 | Tools | https://modelcontextprotocol.io/specification/2026-07-28/server/tools | Capabilities; Calling Tools; Error Handling; Security Considerations | Per-request tool visibility; input validation, authorization, rate limits, output sanitation |
| DOC-057 | Transports | https://modelcontextprotocol.io/specification/2026-07-28/basic/transports | Request Metadata; Cancellation | stdio and Streamable HTTP framing; HTTP disconnect does not establish durable cancellation |
| DOC-058 | Authorization | https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization | Roles; Access Token Usage; Error Handling | Protected resource discovery, audience checks, per-request tokens and 401/403 |
| DOC-059 | MCP security best practices | https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices | Token Passthrough; SSRF; State Handle Hijacking; Local MCP Server Compromise | Threats and mitigations, not implementation proof |
| DOC-060 | Legacy MCP lifecycle | https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle | Initialization | Legacy initialize and initialized notification; do not mix with modern lifecycle |
| DOC-061 | MCP Inspector | https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector | Quickstart; upstream image after tool call | Publisher-hosted screenshot and inspection tooling; package/version approval pending |

| Claim | Guide section | Source | Relationship |
|---|---|---|---|
| MCP-C01 | 12 §12.1 | DOC-053–055,060 | Modern per-request metadata vs legacy initialization |
| MCP-C02 | 12 §12.2 | DOC-056–057 | Tool discovery and calls; transport distinct from job authority |
| MCP-C03 | 12 §12.3 | DOC-058–059 | Audience-scoped HTTP authorization and independent downstream identity |
| MCP-C04 | 12 §12.4 | DOC-056,059 | Input/output validation, bounded execution and prompt injection defense |
| MCP-C05 | 12 §12.5 | NONE | Proposed application approval and durable idempotency gates |
| MCP-C06 | 12 §12.6 | DOC-055–057,061 | Protocol-aware tooling and publisher visual reference |
| MCP-C07 | 12 §12.6 | NONE | Original offline policy fixture; not protocol conformance |

No papers added in this pass. Protocol documents are not research publications. SDK and Inspector release pins, advisory/license checks and independent security review remain open.
