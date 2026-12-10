# DAI-02.01 — Network standards and implementation crosswalk

Reviewed 2026-12-06. Sources below are official HTML passages and one proceedings-event abstract. Rolling documentation is not an immutable software version. Version fields indicate documented prerequisites or publisher validation dates, not selected releases. No PDF equations inspected this pass. Standards and research are distinct from vendor implementation instructions; no claims of empirical validation.

| ID | Source | Type / version | URI | Locator | Supported claim | Limitation |
|---|---|---|---|---|---|---|
| LIT-013 | Donenfeld (2017), WireGuard: Next Generation Kernel Network Tunnel | NDSS event report; abstract only | https://www.ndss-symposium.org/ndss2017/ndss-2017-programme/wireguard-next-generation-kernel-network-tunnel/ | Abstract | Layer 3 authenticated encrypted tunnel; peer public-key association | No full-paper locator, throughput transfer or security proof audit |
| STD-001 | RFC 8201 (2017), Path MTU Discovery for IP version 6 | Standards Track | https://www.rfc-editor.org/rfc/rfc8201.html | Sections 3–4 | ICMPv6 Packet Too Big informs path MTU adaptation | No implementation-specific guarantee |
| STD-002 | RFC 4890 (2007), Recommendations for Filtering ICMPv6 Messages in Firewalls | Informational RFC | https://www.rfc-editor.org/rfc/rfc4890.html | Abstract and section 4 TOC | ICMPv6 filtering must account for essential control functions | Detailed per-type rule audit pending |
| DOC-001 | UniFi Zone-Based Firewalls | Network 9.0+ / Gateway 4.1+; article identifies 9.0.108 and UI paths for 9.3/9.4 | https://help.ui.com/hc/en-us/articles/115003173168-Zone-Based-Firewalls-in-UniFi | Requirements; Zone Matrix; Configuring Firewall Policies | Directional zone policy; default rules can be permissive | Hardware/firmware release pairing must be checked |
| DOC-002 | UniFi Creating Virtual Networks (VLANs) | Rolling vendor docs | https://help.ui.com/hc/en-us/articles/9761080275607-Creating-Virtual-Networks-VLANs | Creating VLANs; Static VLAN Assignments | Network creation and switch port/SSID mapping | No specific equipment selected |
| DOC-003 | UniFi Implementing Network and Client Isolation | Rolling vendor docs | https://help.ui.com/hc/en-us/articles/18965560820247-Implementing-Network-and-Client-Isolation-in-UniFi | Gateway, Switch, AP Segmentation | Enforcement differs at routing, switching and wireless layers | Check ACL compatibility and test actual paths |
| DOC-004 | WireGuard conceptual overview | Rolling project docs | https://www.wireguard.com/ | Conceptual Overview; Simple Network Interface | IP encapsulation and peer-key configuration; key distribution external | Not an identity lifecycle service |
| DOC-005 | Tailscale Connection types | Validated by publisher 2026-06-01 | https://tailscale.com/docs/reference/connection-types | Connection types; Determine your connection type | Direct, DERP and peer relays; diagnostic commands | No measured performance claimed |
| DOC-006 | Tailscale Grant examples | Rolling vendor docs | https://tailscale.com/docs/reference/examples/grants | Allow all | Explicit wildcard rule creates broad connectivity | Inspect effective policy before enrollment |
| DOC-007 | Tailscale ACL examples | Rolling vendor docs | https://tailscale.com/docs/reference/examples/acls | Allow all (default ACL) | New tailnet may start with allow-all policy | Default setup differs from deny-by-default evaluation semantics |
| DOC-008 | Tailscale other VPNs FAQ | Validated by publisher 2026-01-12 | https://tailscale.com/docs/reference/faq/other-vpns | Opening answer; Workarounds | Conflicts in routes, firewall and OS capabilities | Do not adopt workarounds that weaken egress restrictions |
| DOC-009 | Headscale Policy | Stable rolling documentation | https://headscale.net/stable/ref/acls/ | Introduction; Allow All | Missing policy or omitted ACL/grant fields can allow all traffic | Pin server/client releases and confirm policy subset |
| DOC-010 | Headscale welcome | Stable rolling documentation | https://headscale.net/stable/ | Design goal | Self-hosted control service for a single tailnet | No enterprise feature parity or operational SLA inferred |
| DOC-011 | K3s Requirements | Rolling docs; exact release pending | https://docs.k3s.io/installation/requirements | Architecture; Networking; Inbound Rules | Linux CPU architectures; conditional node/control ports | Pin version and CNI; do not expose cluster ports to WAN |
| DOC-012 | Tailscale Grants | Validated by publisher 2026-07-24 | https://tailscale.com/docs/features/access-control/grants | Opening description | Scoped network/application permissions | Application authentication still required |

## Claim ledger

| Claim | Chapter | Source IDs | Supported or proposed application | Acceptance boundary |
|---|---|---|---|---|
| NET-001 | 04 §4.1 | DOC-001 | Directional routing policy; documented ZBF prerequisites | Vendor support, no deployment evidence |
| NET-002 | 04 §4.2 | DOC-002 | Assign networks to appropriate switch ports and SSIDs | Validate tagged uplinks and untagged endpoints |
| NET-003 | 04 §4.2 | DOC-003 | Separate routed and same-segment enforcement | Test intra-VLAN traffic; device capability matters |
| NET-004 | 04 §4.3 | LIT-005,DOC-001 | Least privilege zone and service contract | Proposed rules; app authorization independent |
| NET-005 | 04 §4.4 | STD-001,STD-002 | Permit necessary scoped ICMPv6; verify PMTU | Detailed packet-type audit and path tests pending |
| NET-006 | 05 §5.1 | LIT-013,DOC-004 | Layer 3 tunnel and externally managed peer lifecycle | Abstract/design only |
| NET-007 | 05 §5.2 | DOC-005 | Direct and relayed transport modes | Record actual path type and application performance |
| NET-008 | 05 §5.3 | DOC-006,DOC-007,DOC-012 | Remove initial wildcard allow-all policy; explicit grants | Confirm source/destination identities and positive/negative tests |
| NET-009 | 05 §5.2–5.3 | DOC-009,DOC-010 | Self-hosted coordination; explicit policy required | Server/client compatibility, recovery and relay dependencies pending |
| NET-010 | 05 §5.4 | DOC-008,STD-001 | Overlay reachability and internet egress are distinct | Test IPv4, IPv6, DNS, MTU and failure paths |
| NET-011 | 04 §4.3 / 06 planned | DOC-011 | 6443/TCP cluster API and conditional CNI ports | Linux cluster only; no WAN exposure |
| NET-012 | 04 §4.5 / 05 §5.5 | NONE | Staged deployment, fail-closed policy and rollback | Guide design; operational tests not run |

Existing LIT-005 remains abstract-level. Prior [mathematical crosswalk](crosswalk.md) remains intact. Independent correction/errata checks, full WireGuard paper review and release-specific documentation snapshots remain pending. No local or external infrastructure was tested. Version selection is required before executing installation or policy changes.

## GUIDE-03 vendor procedure supplement

Inspected 2026-12-07. The existing DOC-001–003 identifiers remain authoritative. Additional publisher references for the [operator walkthrough](../walkthrough/home-lab-network.md):

| Source | Locator | Supported operator instruction | Boundary |
|---|---|---|---|
| [UniFi Switch Port VLAN Assignment](https://help.ui.com/hc/en-us/articles/26136855808919-Switch-Port-VLAN-Assignment-Trunk-Access-Ports) | Key Terminology; Configuring UniFi Switch Ports | Native access membership and restricted tagged trunk selection | Hardware and exact version unverified |
| [UniFi Switch Settings](https://help.ui.com/hc/en-us/articles/33402927617047-UniFi-Switch-Settings) | Port Settings; Device Settings | Port Manager navigation, port behavior and model-dependent availability | No actual switch inspected |
| [UniFi VLAN Troubleshooting](https://help.ui.com/hc/en-us/articles/9592924981911-Virtual-Network-VLAN-Troubleshooting) | VLAN Viewer; Wireless Clients Unable to Join WiFi | Trace allowed tags across uplinks; upstream illustrative examples | No lab screenshot or network test |
| [UniFi Backups and Migration](https://help.ui.com/hc/en-us/articles/360008976393-Backups-and-Migration-in-UniFi) | Offline Backups; Restoring From a Backup | Supported console backup/export and restore navigation | No backup or restore executed |

Rolling vendor references checked for the described controls, not selected firmware or immutable version snapshots. No new equipment, service or network dependency selected.
