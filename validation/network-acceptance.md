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

## Operator walkthrough and execution timing

Use the [home lab network build](../walkthrough/home-lab-network.md) for pre-change inventory, controlled endpoint procedures, rule and port review, and rollback evidence. The TCP probe is transport-only. N03–N05 require reachable positive controls and corroborating evidence. Record N12 and any actual service-dependent checks as BLOCKED until the required implementation exists. Optional overlay/VPN case applicability must be reviewed. No acceptance criteria or gate states are changed by this navigation aid. Resolve any prerequisite timing conflict through the build and security reviewers before acceptance.
