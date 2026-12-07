# 4. Segmented network infrastructure

Status: DESIGNED / DAI-02.01. [Evidence register](../literature/network-crosswalk.md). All examples are synthetic and vendor-neutral at the policy level, with UniFi as one implementation.

For the sequential operator procedure, see [home lab network build](../walkthrough/home-lab-network.md). The zone and flow contract below remains canonical.

## 4.1 Architecture and prerequisites

Build a wired switched underlay with a routed security boundary. A Wi-Fi mesh provides access connectivity, not a shared accelerator fabric. Prefer wired links for throughput-sensitive compute and storage. Record gateway/controller version, switch capabilities, port speed, uplink capacity, VLAN support, OS/CPU architecture, power and recovery method before choosing products or versions.

DOC-001 documents UniFi Network 9.0+ and gateway 4.1+ for zone-based firewalling; its documented UI paths differ between 9.3 and 9.4. Verify the installed release and supported device before choosing the UI. Do not perform a firewall-framework migration as part of routine AI setup.

## 4.2 Synthetic addressing and physical deployment

Use the following example only in an isolated authorized laboratory. Allocate different nonoverlapping ranges when integrating with existing networks, pod/service CIDRs, overlays or other sites.

| Zone | VLAN | IPv4 example | Purpose |
|---|---:|---|---|
| Management | 110 | 10.210.10.0/24 | Administrative bastion and network management |
| Client | 120 | 10.210.20.0/24 | Authorized AI request clients |
| Services | 130 | 10.210.30.0/24 | MCP, broker, dispatcher and artifact services |
| Workers | 140 | 10.210.40.0/24 | Compute endpoints |
| Storage | 150 | 10.210.50.0/24 | Artifact backend, accessible by service only |
| Guest | 160 | 10.210.60.0/24 | Untrusted clients |

IPv6: allocate a separately validated nonoverlapping prefix per VLAN, with appropriate routing and control traffic. No sample global IPv6 allocation is presumed. Use a lab-generated ULA prefix if appropriate. Do not equate disabled IPv6 internet routing with disabling all IPv6 functionality.

Sequence: export the configuration and establish independent rescue access; create one isolated VLAN at a time; configure DHCP and approved DNS; map access ports to the intended VLAN; restrict tagged uplink membership; confirm reachability on each link before moving workloads. For UniFi, use the virtual network and port assignment procedures in DOC-002. Establish a dedicated management path before changing any management VLAN. Gateway policy is not enough for traffic staying inside a VLAN: enforce same-segment separation through compatible switch ACLs, endpoint policy or separate VLANs; AP client isolation alone is insufficient for wired or multi-AP paths (DOC-003). See [Figure 01](../diagrams/01.md) and [Figure 02](../diagrams/02.md).

## 4.3 Required flow contract

All rules below are proposed and direction-specific. Permit established/related return traffic consistent with policy. Deny unlisted new connections. Use service-specific destination objects rather than entire VLANs. TLS and application authorization remain mandatory for protected service flows. Ports are conventional candidate service settings; confirm actual endpoints and release.

| Rule | Initiator | Destination | Transport | Condition |
|---|---|---|---|---|
| F01 | Authorized management | Approved administration endpoints | TCP 443/22 | Only selected management services |
| F02 | Authorized management, Linux cluster nodes | K3s control plane | TCP 6443 | Cluster enrolled nodes and bastion only |
| F03 | Authorized client | MCP gateway | TCP 443 | Authenticated HTTPS |
| F04 | Worker | Broker | TCP 4222 | TLS, scoped broker credentials |
| F05 | Worker | Dispatcher and artifact API | TCP 443 | Separate identity and access scope |
| F06 | Dispatcher | Job ledger | TCP 5432 | Restricted database role, TLS |
| F07 | Artifact service | Storage backend | Selected storage protocol | Only required authenticated endpoint |
| F08 | Approved endpoints | Approved DNS/time services | UDP/TCP 53, UDP 123 | Only if conventional DNS/NTP selected |
| F09 | Linux cluster nodes | Linux cluster nodes | CNI-specific | Choose one CNI and its documented required ports |
| F10 | Guest | Protected zones | Deny | No management, data or workload access |
| F11 | Any protected endpoint | Internet | Policy restricted | Only approved destinations/path; default deny direct bypass |

F09: DOC-011 identifies UDP 8472 for Flannel VXLAN, UDP 51820 and 51821 for Flannel WireGuard (IPv4 and additional IPv6 respectively), TCP 10250 for node metrics/API as applicable, TCP 2379–2380 for embedded-etcd HA and additional registry ports if enabled. None should be broadly exposed. Do not enable alternate CNI backends simultaneously. Preserve the host firewall and tailor rules to the chosen CNI/OS; no blanket firewall disable. Keep cluster membership site-local for initial design. Native macOS workers use the service interfaces rather than joining Linux K3s. The deployment release and exact port inventory are deferred to Chapter 6.

## 4.4 Dual-stack and DNS

Specify policy separately for IPv4 and IPv6, including approved overlay underlay traffic. Where internet VPN egress is required, block unauthorized direct egress even if a tunnel disappears or routes change. Enforce at the actual forwarding path, including native endpoints, rather than relying on route preference. Keep required scoped ICMPv6 for link operation and PMTU (STD-001, STD-002); audit per-type rules before apply. DNS requests must reach an approved resolver; address encrypted DNS and other bypasses using endpoint and egress policy, not only UDP port 53. DNS success does not prove application reachability or egress compliance. [Figure 04](../diagrams/04.md) and [Figure 13](../diagrams/13.md).

## 4.5 Build and rollback gates

1. Inventory and version gate: record exact releases, interfaces, subnet nonoverlap, authorized test scope, configuration backup and independent management recovery.
2. Network gate: create isolated test VLANs and verify port tagging, DHCP, DNS and routing; establish narrow allow rules and deny remaining new connections. Test both directions and same-VLAN paths.
3. Egress gate: verify both address families, resolver path, MTU and failure behavior. Do not approve remote access until passed.
4. Service gate: run a synthetic request through authenticated endpoints; capture source/destination identity and redacted logs.
5. Rollback: stop job admission, detach pilot endpoints, revoke temporary access, restore the reviewed prior configuration using independent management, and retest unaffected traffic. Preserve state and logs. Do not restore a known unsafe egress policy while protected workloads remain connected.

Acceptance cases are defined in [network acceptance](../validation/network-acceptance.md). No equipment configuration or laboratory test is represented as executed.

---

[Previous: 03](./03-distributed-systems.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 05](./05-private-overlays.md)
