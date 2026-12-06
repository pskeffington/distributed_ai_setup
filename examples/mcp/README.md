# Offline MCP tool policy fixture

From the repository root:

```sh
node examples/mcp/tool-policy.mjs
```

The exact functions were exercised in a JavaScript evaluation environment. Node CLI execution is not recorded. [Observed checks](../../validation/evidence/mcp-policy.json). No dependency install, network listener, model, tool side effect or MCP server. Inputs are prevalidated synthetic principals and already-parsed ordinary objects, not raw wire JSON. The policy does not implement duplicate JSON-key detection, cryptographic token checks, approval issuance/consumption or object lookup. The caller must not be able to set the trusted principal. A successful intent is not authority to execute outside a guarded transaction.

## Future isolated MCP build and visual inspection

1. Choose a compatible modern SDK, pin the exact package and full transitive lock, review licenses and advisories. Use the [2026-07-28 specification](https://modelcontextprotocol.io/specification/2026-07-28) and record the supported revision. Confirm unsupported-version errors and legacy compatibility separately.
2. Build an allowlisted stdio demonstration under a restricted identity. Do not launch unreviewed servers from copied command strings. For network access, implement the selected revision's authenticated HTTP transport and verified OAuth issuer, audience and scopes. Keep listeners private. Use a separate restricted identity for downstream jobs.
3. Review and install an exact approved Inspector release in a disposable environment; consult [official Inspector instructions and screenshot](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector). Do not use an unpinned npx invocation. Launch the approved binary using its release-specific CLI, connect to the approved fixture process, inspect Tools and send only synthetic input. Keep its browser URL/token private and do not expose its proxy.
4. Verify tool listing for authorized and denied identities, valid and invalid arguments, result shape, protocol error and tool error, denied approvals and bounded failures. Record actual messages and sanitized captures, never authorization headers or secret URLs.
5. Implement atomic approval consumption, job admission, tenant-scoped lookup, durable idempotency, rate/resource limits, audit and recovery before enabling effects. Integrate with NATS/PostgreSQL and K3s only after prior acceptance gates pass.

See [acceptance](../../validation/mcp-acceptance.md). Exact package pins and real execution are deferred.
