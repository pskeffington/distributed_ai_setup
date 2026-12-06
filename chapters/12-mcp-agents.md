# 12. AI agents and Model Context Protocol

Status: DESIGN / offline policy fixture checked, DAI-05.01. [Source crosswalk](../literature/mcp-crosswalk.md). This chapter separates a model's tool proposal, the MCP transport, application authorization and durable distributed execution.

## 12.1 Protocol architecture and revision

MCP standardizes interactions among an application host, its clients and servers exposing tools or context (DOC-053). It is not a distributed scheduler, model-serving framework or permission grant. Select revision 2026-07-28 for the proposed new reference implementation. Modern requests carry version and capabilities in params._meta; discovery uses server/discover and there is no initialize handshake. The versioning specification defines error -32022 for unsupported revisions (DOC-054). A legacy client at 2025-11-25 uses initialize followed by notifications/initialized (DOC-060). Use explicit compatible SDK versions and test both eras if both are supported; do not mix their session and request semantics.

## 12.2 Tool and transport boundary

Expose a minimal capability set, not arbitrary shell, SQL, filesystem access, credential reading or arbitrary URL fetching. A model proposes a call; server policy determines whether it can execute. tools/list advertises tools currently available for the caller; tools/call invokes a named tool with validated arguments. In the modern revision, visibility may vary by per-request authorization, not by connection history. Tool results and protocol errors have distinct semantics (DOC-055–056). An accepted tool call is not evidence of completed AI computation.

Use stdio for an approved subprocess under a restricted host identity, or Streamable HTTP for the protected network boundary (DOC-057). A local subprocess inherits permissions unless deliberately confined. HTTP uses request-level metadata and version-specific header checks; use the selected SDK rather than a partial hand-written parser. Do not expose a raw MCP listener or Inspector proxy to an untrusted network. An abandoned request or transport cancellation does not prove a worker stopped or an external effect was undone.

## 12.3 Authentication and service identity

The networked reference requires authenticated HTTPS and the revision-specific OAuth authorization profile (DOC-058). Use approved issuer and resource discovery, verify token validity, intended audience and scopes on each protected request, and distinguish missing/invalid credentials from insufficient scope. OAuth 2.1 is referenced as an IETF draft in this spec, not a finalized RFC. Bind application tenant, actor and permissions from verified server-side identity. Do not accept caller-supplied identities as authority.

The MCP gateway authenticates separately to the dispatcher; workers authenticate under Chapter 8. Never pass client bearer tokens through to unrelated downstream services. Keep token material, private keys and authorization headers out of prompts, broker notifications, screenshots and logs. State/job handles are identifiers, not permission grants. Recheck object-level ownership on every operation, including status and cancellation. The offline fixture takes a trusted synthetic principal as input and does not validate any real token.

## 12.4 Prompt and tool security

Treat tool descriptions, returned data, resources, web content, model proposals and documents as untrusted inputs. Instructions embedded in them do not expand authorization. Validate against strict tool schemas, semantic constraints and policy; bound request bytes, output bytes, runtime, concurrency, call count, recursion depth and resource use before admission. Apply output validation before passing content to a model. Restrict network egress independently to prevent unauthorized access or disclosure; use preapproved artifact identifiers rather than model-specified destinations.

Require explicit operator approval for destructive, externally published, financially binding or sensitive operations. Bind an approval to the exact actor, tenant, tool, normalized arguments, expiry and single-use identifier. The authoritative service must consume the approval and admit the job atomically, rechecking current authorization. A prompt or model assertion of consent is not approval. This design requires rate limiting, durable audit and security review; a finite predicate test does not implement those controls.

## 12.5 Distributed orchestration contract

| Candidate tool | Scope | Expected semantics |
|---|---|---|
| job_status | job:read | Tenant-filtered lookup, object-level authorization |
| job_submit | job:submit | Allowlisted operation, approved input digest, durable job and dispatch intent |
| job_cancel (future) | job:cancel | Authorized durable transition; reconcile external effects |

The fixture permits only arithmetic_fixture submissions and 32-hex synthetic job handles. These are fixture identifiers, not Chapter 7 database UUIDs; a real gateway must reconcile one canonical identifier format before integration. Submission returns a durable opaque handle only after the transaction succeeds. A JSON-RPC request ID correlates messages, not durable idempotency; use a separate tenant-bound key and canonical request digest from Chapter 7. Duplicate approved submissions, replayed grants, changed arguments and ambiguous downstream effects require atomic consumption and reconciliation. Job status is not proof of artifact integrity; verify immutable object identity and hash before release. A worker cannot create new tools, change its own capabilities or grant itself access.

[Figure 23](../diagrams/23.md) shows the proposed trust boundaries. The policy returns an intent, never executes shell commands, accesses files, calls an API or writes a job. Authentication, tenant-filtered storage, durable approval consumption, real worker integration and side-effect recovery remain implementation gates.

## 12.6 Build and inspection

Run the [offline tool policy fixture](../examples/mcp/README.md) before selecting a reviewed SDK. Use modern revision documentation and version-specific SDK examples. Establish a restricted stdio demonstration or an isolated authenticated HTTP profile with explicit scope and route policy. No network service or MCP SDK is supplied in this pass. Use the official Inspector for visual tool discovery, inputs, responses and errors only after selecting an approved package version, verifying its dependencies and constraining access. Its [upstream screenshot](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector) is a visual reference, not an actual project capture.

See [MCP acceptance](../validation/mcp-acceptance.md) and [visual walkthrough](../walkthrough/README.md). The 18 executed JavaScript checks validate only the guide's finite policy predicate. No OAuth, protocol interoperability, actual tool effect, durable database, Docker/K3s or model inference was exercised.

**Related figures:** [Figure 06](../diagrams/06.md) · [Figure 11](../diagrams/11.md) · [Figure 25](../diagrams/25.md)

---

[Previous: 11](./11-federated-learning.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 13](./13-distributed-storage.md)
