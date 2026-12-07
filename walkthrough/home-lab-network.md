# Home lab network build — UniFi

Status: DESIGNED / NOT RUN, GUIDE-03, 2026-12-07. Scope: the existing single-site R0–R3 architecture, not a new network profile. The [Chapter 4 zone and flow contract](../chapters/04-network-infrastructure.md) and [N01–N14 protocol](../validation/network-acceptance.md) remain authoritative. No household network migration or hardware purchase is required by this walkthrough.

## 1. Plan before connecting the lab

Complete the [offline foundation](../examples/reference/README.md#step-1-complete-offline-fixture-sequence), record G00 disposition and obtain explicit permission for an isolated network change. Review official firmware and software support and the [dependency register](../planning/dependency-register.md). Use existing equipment only if it provides the required controls. An unmanaged switch cannot enforce a configured trunk or switch ACL. Do not infer these capabilities from the number of Ethernet ports.

Use the existing [physical diagram](../diagrams/01.md), [zone diagram](../diagrams/02.md), and [egress diagram](../diagrams/04.md). The lab may be connected to a gateway that also serves a household, but lab ports, policies and test targets must be separately scoped. The home network is not a test target.

| Role | Physical connection | Required capability |
|---|---|---|
| Gateway | Existing WAN and wired switch uplink | Reviewed VLAN routing, IPv4/IPv6 policy, DNS and independent administrative access |
| Managed switch | Gateway and wired lab hosts | Explicit native/tagged VLAN membership, applicable isolation controls |
| Management computer | Preserved management path | Local authorized configuration and recovery |
| Client / services / workers / storage | Assigned wired access ports or separately validated VM interfaces | Role-specific network membership and host policy |
| Optional AP | Approved uplink and lab SSID | Correct VLAN tagging and applicable wireless isolation |

Record power, cooling, cable type, negotiated link speed, uplink capacity and recovery availability. Do not add Wi-Fi, an overlay, or extra hardware merely to complete an illustration. Prefer wired compute links; keep existing management connectivity unchanged.

Copy this synthetic worksheet into a private record. Replace aliases and example ports with actual verified assignments. A gateway and switch may be the same physical appliance if it supports the controls.

| Link alias | Endpoints | Native VLAN | Tagged VLANs | Purpose |
|---|---|---|---|---|
| UPLINK | Gateway / managed switch | Existing reviewed management/native setting | Only required lab VLANs not native, plus existing required networks | Routed lab transit |
| ADMIN | Management computer / switch | 110 if separately provisioned | None | Administration |
| CLIENT | Authorized client / switch | 120 | None | Request submission |
| SERVICE | Linux services / switch | 130 | None | Service interfaces |
| WORKER | Native Mac or Linux worker / switch | 140 | None | Compute |
| STORAGE | Artifact backend / switch | 150 | None | Scoped storage |
| GUEST-TEST | Disposable untrusted test device / switch | 160 | None | Negative tests |

All six IDs come from Chapter 4. No specific switch port numbers are assumed. If a VM uses a VLAN-aware trunk, document its host, virtual switch, permitted tags and guest NIC mapping separately. NAT, bridging and host co-location can change the actual security boundary; test from inside the guest, not solely from the hypervisor.

For each subnet, record network/prefix, gateway, DHCP pool, reserved addresses, approved DNS/time destinations and IPv6 policy. Use Chapter 4's synthetic IPv4 ranges only after checking every existing LAN, VPN, VM, K3s pod/service and planned site range for overlap. Keep the existing network and its DHCP service intact. For IPv6, use a separately reviewed prefix plan and retain required link-local/control traffic. Do not treat an IPv4-only K3s pod network as evidence that the hosts cannot use IPv6.

## 2. Back up and preserve management

Before any write, identify gateway/controller and switch firmware, administrative owner, intended device/port changes, existing rule order, independent local access, and rollback window. Record the private backup filename, UTC time and integrity hash.

For supported UniFi Cloud Gateways, consult the official [backup procedure](https://help.ui.com/hc/en-us/articles/360008976393-Backups-and-Migration-in-UniFi). The vendor documents local export in Settings → Control Plane → Backups. Self-hosted Network Server and older devices may require different backup procedures. Verify the applicable release and retain the export in restricted storage.

Keep a working administration session and a separate verified recovery path outside the intended changes. Do not move the management VLAN or gateway uplink first. A backup alone is not a tested recovery path. If management recovery cannot be demonstrated safely, stop before changing segmentation.

## 3. Create the isolated networks

Official [virtual network instructions](https://help.ui.com/hc/en-us/articles/9761080275607-Creating-Virtual-Networks-VLANs) describe the UniFi Network Settings → Networks workflow. Use the installed version's matching controls.

1. Start with a single new, unused lab VLAN and leave every existing network untouched. Assign its reviewed name, VLAN ID, subnet and DHCP/DNS settings. Confirm the intended gateway handles routing.
2. Keep all workload ports disconnected until its restrictive policy is staged. Merely creating a VLAN neither assigns endpoints nor establishes a deny policy.
3. Configure the existing gateway zones and policies in section 5 before enabling access. Add the remaining reviewed lab VLANs in the same manner, one at a time. Never enable broad forwarding to diagnose initial setup.
4. Use a disposable endpoint to verify address, prefix, default route, resolver and actual permitted path on the new VLAN before attaching the next role.

## 4. Assign access ports and trunks

Open the relevant switch in the Ports view or use Devices → switch → Ports → Port Manager where supported. See [official port assignment](https://help.ui.com/hc/en-us/articles/26136855808919-Switch-Port-VLAN-Assignment-Trunk-Access-Ports) and [switch settings](https://help.ui.com/hc/en-us/articles/33402927617047-UniFi-Switch-Settings).

- Ordinary host port: select its intended native network and disallow tagged VLANs (documented Block All setting). This does not block traffic on the native VLAN.
- Switch uplink: preserve the existing native network and select only necessary tagged networks using the documented custom selection. Verify both ends and every intermediate link before applying.
- AP uplink, if used: preserve AP management and explicitly allow the SSID's VLAN along the path. For nondefault VLANs, the AP's directly connected native network must not equal its broadcast SSID network. Do not change existing production SSIDs.

Check the VLAN Viewer against the port worksheet. [Vendor troubleshooting illustrations](https://help.ui.com/hc/en-us/articles/9592924981911-Virtual-Network-VLAN-Troubleshooting) show common incorrect-tagging examples, including missing uplink membership and AP native network conflicts. They are upstream diagrams, not captures of this lab.

## 5. Configure directional policy

Use [UniFi zone-based firewall guidance](https://help.ui.com/hc/en-us/articles/115003173168-Zone-Based-Firewalls-in-UniFi). The documented prerequisites are Network 9.0+ and gateway 4.1+ on compatible equipment. For Network 9.4, the vendor identifies Settings → Zones or Policy Table. For 9.3, it identifies Settings → Policy Engine → Zones. Do not assume these menu names on a different version. Do not migrate an existing firewall implementation to follow this guide.

Map the six lab networks to their reviewed zones. Preserve built-in gateway and WAN policy outside the lab. Create narrow required allows first, then a scoped deny for unlisted new connections, with explicit ordering above permissive defaults. Include both address families and necessary scoped infrastructure traffic (DHCP, DNS, time and IPv6 control messages) as applicable. Verify the effective policy rather than relying on names or the visual zone matrix. Do not install a blanket block on gateway traffic that breaks management or required network functions.

For example, F04 is a **future** worker-to-broker allow: select only the authorized worker source, the approved broker endpoint and TCP 4222, allow only the required direction and related return traffic. Do not enable it for the R1 unauthenticated smoke broker. No host-facing broker or database listener is needed for R1. Enable R3 application rules only when the corresponding identity and service gates permit. Treat F02/F09 cluster paths as conditional on the selected Linux cluster configuration. Keep all unused flows closed.

| Review item | Required decision |
|---|---|
| F01 | Specific management source and destination; no ordinary worker access |
| F02/F09 | Only approved Linux cluster members, exact control/CNI ports; no WAN access |
| F03–F07 | Only the intended service-to-service directions and scopes from Chapter 4; no blanket VLAN allow |
| F08 | Actual infrastructure endpoints, necessary protocol exceptions, no unrestricted DNS bypass |
| F10 | Guest-to-protected denial and no guest management access |
| F11 | Approved egress only; no direct fallback where VPN egress is required |
| Intra-zone and same-VLAN | Preserve host/switch restrictions; do not assume gateway filtering sees switched traffic |

Check automatic return rules, connection state, IP version, rule order and other pre-existing policies. Include an explicit reverse-direction new-connection test. For direct same-segment traffic, use supported endpoint or switch enforcement. See [official isolation guidance](https://help.ui.com/hc/en-us/articles/18965560820247-Implementing-Network-and-Client-Isolation-in-UniFi). AP isolation is not a wired or multi-AP control. Do not enable an isolation toggle that silently overrides a required allowed flow; inspect effective behavior.

## 6. Verify one endpoint at a time

Read-only host commands below require approved OS tools. Run on the selected disposable endpoint and record the source interface and expected network. Keep raw addresses private.

```sh
# Linux
ip -br addr
ip -4 route
ip -6 route
ip neigh
```

```sh
# macOS
ifconfig
netstat -rn -f inet
netstat -rn -f inet6
```

A DHCP lease or route listing does not demonstrate packet delivery. For N03–N05, have the authorized tester provision a known reachable temporary test endpoint on the exact intended destination interface. Use only that endpoint and approved test port, not a network scan. Never expose an unauthenticated application service to manufacture a positive control.

The following TCP probe uses the already required Python 3 toolchain. Set LAB_HOST to a numeric address of the approved target and LAB_PORT to its reviewed test port. Run separately from each authorized and denied source, repeating for each required IPv4/IPv6 address. For scoped IPv6 link-local destinations, the approved zone/interface suffix must be supplied. The socket timeout is three seconds per connection attempt. This command does not start a listener or send application data.

```sh
python3 - "${LAB_HOST:?approved numeric target}" "${LAB_PORT:?approved TCP port}" <<'PY'
import socket
import sys

host, port = sys.argv[1], int(sys.argv[2])
if not 1 <= port <= 65535:
    raise SystemExit("invalid port")
try:
    addresses = socket.getaddrinfo(
        host, port, type=socket.SOCK_STREAM,
        flags=socket.AI_NUMERICHOST | socket.AI_NUMERICSERV
    )
except OSError as exc:
    print("TARGET_INVALID", type(exc).__name__)
    raise SystemExit(2)
for family, kind, protocol, _, address in addresses:
    with socket.socket(family, kind, protocol) as conn:
        conn.settimeout(3)
        try:
            conn.connect(address)
        except OSError as exc:
            print("NOT_CONNECTED", type(exc).__name__, exc.errno)
        else:
            print("CONNECTED")
            raise SystemExit(0)
raise SystemExit(1)
PY
```

Exit 0 indicates a completed TCP handshake, not authorized application access. Exit 1 indicates no successful connection, not conclusive evidence of a firewall denial. Exit 2 indicates invalid target resolution. Other errors are execution failures. For a negative result, establish a positive control from the permitted source before and after the probe, corroborate with gateway/endpoint policy logs or controlled packet observation, and test reverse initiation separately. Record any unsupported path as BLOCKED. A route error, absent listener or bad DNS alone cannot prove policy. This probe does not test UDP, DNS, TLS identity, application scope or ICMP.

Use the approved resolver and controlled query name to verify DNS (N08). Record actual resolver path, query result and rejected alternatives, including any applicable encrypted DNS bypass cases. For N06/N07, test controlled IPv4 and IPv6 destinations and inspect the observed forwarding path rather than relying on public IP websites or the VPN icon. Preserve needed scoped ICMPv6 and test path MTU under N09. Do not use third-party destinations for probing without authorization.

## 7. Complete G01 and preserve later checks

Use the existing [N01–N14 register](../validation/network-acceptance.md). The following execution groups are navigation aids, not replacement tests.

| Cases | Execution point and evidence |
|---|---|
| N01–N02 | Inventory, route review, port membership and VLAN Viewer plus actual endpoint checks |
| N03–N05 | Controlled reachable listeners, directional allow/deny and intra-segment checks. Repeat against actual services when provisioned. |
| N06–N09 | Egress, required VPN failure, resolver enforcement and MTU; test IPv4 and IPv6 separately |
| N10–N11 | Overlay path and interruption if selected; WAN behavior still applies at the local site |
| N12 | Real enrolled worker revocation and job-claim denial requires later identity/worker implementation |
| N13 | Authorized isolated rollback rehearsal and positive/negative retest |
| N14 | Overlay peer negative access if an overlay is selected |

At initial network staging, mark checks that depend on unavailable integrated services BLOCKED. At the single site, explicitly document absent optional overlay or VPN features and obtain reviewer disposition for affected cases; do not convert an untested required case into PASS. If the existing G01 acceptance dependency prevents later service acceptance, the build/QA and security reviewers must reconcile the network-versus-service test timing before any gate change. G01 remains NOT RUN in the canonical register. Do not promote it based on this walkthrough or bypass prerequisites.

## 8. Recovery and troubleshooting

If a new VLAN has no DHCP, verify the access port, every uplink tag, gateway interface and intended DHCP scope. If a forbidden connection succeeds, disconnect the affected pilot endpoint and stop that stage. Inspect effective source/destination roles, actual routing path, policy order, same-segment path and IPv6 forwarding. If a required connection fails, verify the endpoint and permitted path before changing any policy. Never disable the host firewall or add an all-to-all rule to diagnose the failure.

Rollback only the reviewed lab changes in reverse order. Stop affected workloads, disconnect test ports, revoke any temporary access, restore prior port/rule settings through the independent management path and retest unchanged network connectivity. Restore a backup only as authorized for the matching device/version. Do not restore an unsafe rule while protected workloads are connected. Preserve logs and obtain review before another attempt.

## 9. Visual evidence checklist

Use these subdivisions of the existing network acceptance cases, not new deployment gates. Capture actual configuration screens when available and store the raw evidence privately. Include timestamp, release, source commit, test ID, result and redaction record.

| Checkpoint | Actual capture needed | Source visual reference |
|---|---|---|
| N01 inventory and backup | Version, backup confirmation, private inventory | Official backup guide in section 2 |
| N02 network creation | Lab network settings and reviewed assignment | Official VLAN guide in section 3 |
| N02 port topology | Port Manager and VLAN Viewer | Official port/troubleshooting guides in section 4 |
| N03–N05 policy | Zone matrix, matching rule order, allowed/denied endpoint output | Official firewall/isolation guides in section 5 |
| N06–N09 forwarding | Controlled dual-stack and DNS/path measurements | [Figure 04](../diagrams/04.md), conceptual only |
| N13 rollback | Restored configuration and repeated checks | Official backup guide in section 2 |

All captures and runtime cases are pending. Do not publish identifying addresses, device serials, tokens, configuration backups or screenshots containing private topology. The repository's [illustrated walkthrough](README.md) distinguishes publisher illustrations and project-owned runtime evidence.

[Home lab sequence](home-lab.md) · [Network acceptance](../validation/network-acceptance.md) · [Source crosswalk](../literature/network-crosswalk.md)
