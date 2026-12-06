# 5. Private overlays and routed connectivity

Status: DESIGNED / DAI-02.01. [Evidence register](../literature/network-crosswalk.md).

## 5.1 Separate the network planes

The physical underlay carries traffic. A routed private link or identity-aware overlay adds authenticated connectivity. An application plane controls who may submit, claim and commit AI jobs. Internet egress policy controls where non-overlay traffic can leave. A tunnel does not replace an application authorization service or an internet egress policy.

LIT-013 (abstract) and DOC-004 describe WireGuard's Layer 3 encrypted tunnel and association of peers with keys and tunnel IPs. WireGuard leaves configuration and key distribution to other layers. No claim of measured throughput or security equivalence across products is made.

## 5.2 Choose the simplest adequate transport

| Choice | Appropriate use | Required operations |
|---|---|---|
| Routed segmented LAN | One location, predictable wired path | Routing policy and service authentication |
| Managed site-to-site routed VPN | Fixed locations with nonoverlapping networks | Gateway identity, routing and recovery |
| WireGuard | Small explicit peer/routing topology | Key lifecycle, endpoint discovery/configuration, revocation |
| Tailscale | Roaming/NAT-constrained authenticated endpoints | Coordination account, policy, relays, client lifecycle |
| Headscale | Self-managed coordination where supported features suffice | Server TLS, backup/restore, client compatibility, policy, relay dependencies |

Prefer one routed path per destination. Do not add an overlay for a functioning single-site deployment merely to call the architecture a mesh. For cross-site work, send independent jobs and artifact references rather than stretching a synchronous control plane across unpredictable WAN links. Headscale is a self-hosted coordination implementation (DOC-010), not automatic parity with the hosted product. Check current release compatibility, policy limitations and recovery.

DOC-005 describes direct UDP, peer-relay and DERP-relay paths. Direct connections are generally preferred for performance, but path selection changes with NAT/firewall conditions. Measure actual effective throughput and application latency; don't infer capacity from link rates.

## 5.3 Enrollment and least privilege

Before enrolling workload endpoints, select and pin server/client versions, record source of installation packages, set up the identity issuer and establish revocation procedures. Start with deny-by-default network policy and narrowly scoped grants (DOC-012). A new hosted tailnet can initialize with an allow-all rule (DOC-007); Headscale can permit all when a policy is absent or access-control sections are omitted (DOC-009). Inspect effective rules, remove broad wildcard access, and test the compiled policy.

| Identity | Destination | Allowed scope |
|---|---|---|
| worker | broker | TCP 4222 and assigned broker subject |
| worker | dispatcher/artifact API | TCP 443 and assigned job/artifact scope |
| approved client | MCP | TCP 443 and authorized tools |
| management | designated admin endpoint | Explicit administrative service only |
| other peer | protected service | Deny |

Example is a product-independent policy contract, not a paste-ready ACL. Enforce application-layer identity separately. No exit nodes, broad subnet advertisements, public ingress or remote cluster join in the initial design. Store credentials and keys outside Git. Record enrollment, expiration and revocation in a restricted inventory. Revoke a disposable identity and confirm it cannot submit or claim jobs, including after reconnect.

## 5.4 Route and egress verification

Check route conflicts with all other VPNs, site ranges, pod/service networks and DNS configuration. DOC-008 identifies potential firewall, address and OS conflicts. Do not disable an existing protective control to obtain peer connectivity. Use an approved design that explicitly permits required transport and blocks undesired internet egress. Verify the IPv4 and IPv6 forwarding path independently. [Figure 03](../diagrams/03.md), [Figure 04](../diagrams/04.md).

For an authorized test peer, Tailscale diagnostics include:

```sh
tailscale status
tailscale ping <authorized-peer-name>
```

Record direct, peer-relay or DERP relay status, successful authenticated application requests, repeated RTT and payload goodput under representative loads, MTU behavior and reconnect transitions. Redact endpoint identifiers from distributable evidence. For Linux, inspect `ip route` and `ip -6 route`; for macOS inspect `netstat -rn`. These are read-only diagnostics, not proofs that packets follow the intended path. Verify with controlled endpoints, gateway logs and independent packet observation where authorized.

## 5.5 Failure and recovery

Test WAN interruption, coordination-service interruption, credential revocation, relay fallback, DNS unavailability and VPN loss separately. Existing direct connections and new enrollment may have different behavior during control service failure; record actual results. A worker losing the job authority may stage authorized results but must not commit a stale attempt (Chapter 3). Stop accepting new jobs if authorization cannot be verified. Maintain an independent administrative path and documented backup/restore plan for any self-hosted control service. Rollback removes only the pilot route/policy/enrollment, preserves prior verified restrictions, and retests reachability and denied flows.

See [network acceptance](../validation/network-acceptance.md). No overlay has been installed or benchmarked.

---

[Previous: 04](./04-network-infrastructure.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 06](./06-kubernetes-k3s.md)
