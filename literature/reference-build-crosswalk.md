# DAI-06.02 — Reference integration evidence

Official rolling HTML checked 2026-12-06.

| ID | Source | Locator | Limit |
|---|---|---|---|
| DOC-081 | [Docker Compose config](https://docs.docker.com/reference/cli/docker/compose/config/) | Description; --quiet | Resolves and validates Compose model, not runtime or authorization |
| DOC-082 | [Kubernetes authorization](https://kubernetes.io/docs/reference/access-authn-authz/authorization/) | Checking API access | auth can-i queries API authorization; not admission or data-plane enforcement |

DOC-016 K3s air-gap documentation was rechecked for architecture-specific image staging. Existing release lock and its evidence limits remain unchanged. Build sequence, profile tiers and gate checker are original guide design, not claims of upstream conformance.
