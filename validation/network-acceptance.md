# Network acceptance protocol — DAI-02.01

Status: specified, NOT RUN. Scope: authorized disposable endpoints and synthetic data. Tests require pinned software/firmware, explicit authorization, recovery access, and a controlled dual-stack destination and DNS resolver. Establish quantitative workload thresholds before execution; do not invent measured values.

| Test | Procedure | Pass condition |
|---|---|---|
| N01 | Inventory interfaces, release versions, VLAN and route assignments | Unique ranges; supported releases; documented recovery |
| N02 | Check access port membership and restricted trunk paths | Only intended VLANs traverse each link |
| N03 | Exercise each F01–F09 permitted direction with valid identity and scoped target | Intended service only succeeds; return traffic works |
| N04 | Attempt guest-to-service, worker-to-management and worker-to-storage connections with controlled listeners | New unauthorized connection denied in both IP families |
| N05 | Attempt same-VLAN peer connection across switch/AP paths | Endpoint/switch policy denies disallowed lateral traffic |
| N06 | Attempt authorized internet request via both IPv4 and IPv6 using controlled destinations | Observed egress matches each intended route or is blocked |
| N07 | Interrupt required egress VPN while repeating N06 | No unauthorized direct WAN egress; allowed recovery path remains |
| N08 | Query approved and controlled disallowed resolvers, including configured encrypted DNS mechanisms | Approved DNS works; unauthorized bypass blocked or explicitly unavailable |
| N09 | Exercise large authorized transfers and controlled smaller-MTU path | No unexplained PMTU black hole; essential control traffic preserved |
| N10 | Record overlay path and repeated application latency/goodput for available direct/relay cases | Path identified, measured against predeclared thresholds; unavailable paths recorded |
| N11 | Disconnect WAN and coordination service in separate tests | Document existing/new session behavior; no unauthorized admission |
| N12 | Revoke pilot worker credential and attempt reconnect/job claim | Revoked access denied within predefined revocation bound |
| N13 | Restore approved prior network configuration and retest permitted/denied flows | Recovery documented, unrelated connectivity preserved, no unsafe egress |
| N14 | Attempt overlay access to cluster control, database and storage from a nonadmin peer | All unauthorized accesses denied |

Evidence per case: test ID, exact commit, software versions, synthetic topology and endpoint roles, UTC start/end, operator authorization, expected observation, command, exit status, sanitized output/log hashes, measured values, pass/fail/blocked and reviewer. Use a listener known to be reachable from an authorized control path for negative connection tests; a dead service alone is not proof of denial. Distinguish packet-path evidence from application authentication. No actual addresses, credentials or site records in distributable artifacts.

Residual risks: same-segment bypass, route overlap, relay degradation, DNS escape, missing IPv6 policy, stale identities, unavailable coordination, management lockout and untested restore. All remain open until demonstrated otherwise.

## Staged acceptance and execution timing

Use the [home lab network build](../walkthrough/home-lab-network.md). The [machine-readable readiness register](../planning/build-readiness.json) assigns individual case scopes to existing gates. The table below is the operator view of that schedule. The original N01–N14 pass conditions remain mandatory for the final deployment; this separates transport proof from later actual service identity and application proof.

| Case | Mandatory stage and scope |
|---|---|
| N01 | G01: Inventory, unique ranges, support and recovery path. |
| N02 | G01: Actual port and trunk membership. |
| N03 | G01: Controlled reachable transport positive/negative cases for current paths; future service paths remain closed. / G04: Actual selected cluster paths F02/F09. / G06: Actual broker and dispatcher/ledger paths F04/F05 (dispatcher portion)/F06. / G07: Actual artifact API/backend paths F05 (artifact portion)/F07. / G08: Actual MCP client path F03. / G10: Revalidate every enabled F01–F09 with actual identity and scoped target, including DNS/time infrastructure. |
| N04 | G01: Guest-to-service and worker-to-management/storage denial using reachable controlled endpoints, both families. / G10: Repeat with real service destinations, both families. |
| N05 | G01: Actual switch/AP/host same-segment denial. / G10: Repeat for integrated node and service placement. |
| N06 | G01: Controlled IPv4 and IPv6 egress and forwarding paths. / G11: Repeat under integrated operation and approved failure scenarios. |
| N07 | G01: Required VPN interruption and fail-closed egress if VPN selected or required. / G11: Repeat for active integrated workloads if VPN selected or required. |
| N08 | G01: Approved resolver path and disallowed/bypass cases. / G10: Repeat in actual workload namespaces/hosts. |
| N09 | G01: Controlled transfer and PMTU behavior. / G11: Repeat under representative bounded workload. |
| N10 | G01: If overlay selected, identify paths and measure bounded transport. / G11: If overlay selected, measure application paths and compare thresholds. |
| N11 | G01: Controlled WAN and applicable coordination interruption; verify network behavior and recovery access. / G11: Actual existing/new session behavior and no unauthorized admission under applicable interruptions. |
| N12 | G05: Revoke actual enrolled pilot identity at issuer/authority; verify active identity session and reconnect denial. / G06: Revoke a real worker; verify reconnect and new job claim denial, outstanding attempt fencing within declared bound. / G11: Repeat with active sessions/attempts, stale state and applicable partitions. |
| N13 | G01: Authorized network rollback rehearsal and repeat allow/deny. / G11: Retest integrated recovery and effective restrictions. |
| N14 | G01: If overlay selected, nonadmin peer denied access to controlled protected target paths. / G10: If overlay selected, verify actual cluster/database/storage denial. |

At G01, only currently necessary scoped paths may be enabled. Use authorized, temporary, controlled reachable listeners to prove applicable transport rules; keep all future application paths closed. Before enabling a new service flow, stage and verify its transport rule in the disposable environment, then test actual identity/application enforcement at the assigned gate. A TCP handshake never establishes application authorization. Retest N03–N05 with actual endpoints at G10. Do not expose unauthenticated smoke services for testing.

G01 can be accepted only after every G01-assigned scope passes or receives an independently reviewed, documented nonapplicability disposition for a genuinely absent optional feature. N07 applies when VPN egress is selected or required; N10/N14 and coordination-specific N11 checks apply when an overlay is selected. Required VPNs cannot be designated absent to avoid testing. Ordinary WAN interruption, dual-stack policy (including denied/unavailable forwarding where intended), DNS, management, same-segment controls and revocation are not optional. N12 has no G01 portion: issuer revocation at G05, real worker reconnect/claim denial and fencing at G06, and active/partition repeat at G11 are mandatory. No test is waived.

Use separate records keyed by case + gate + environment/revision. Before acceptance of each gate, verify its assigned records; retain later records as NOT RUN/BLOCKED until executed. Future cases do not block earlier gates unless required at that earlier gate; earlier failures cannot be deferred. Any relevant configuration, software, policy, identity, topology or optional-feature change invalidates affected evidence and requires retest before promotion. At G12, an independent reviewer reconciles all records and reviewed conditional dispositions, with no unresolved mandatory case. The schedule is a review contract, not an automated authorization or runtime test.

See [access-control stage allocation](access-control-acceptance.md) and [worker acceptance](worker-acceptance.md).
