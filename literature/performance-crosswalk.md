# DAI-06.01 — Benchmark methodology crosswalk

Reviewed 2026-12-06. New records are official technical guidance and implementation references, not research papers. No published performance figures are imported. Earlier LIT-006–009,011,015–016,018–019 and their source verification boundaries remain unchanged.

| ID | Source | Locator | Boundary |
|---|---|---|---|
| STD-009 | [RFC 6349, Framework for TCP Throughput Testing (2011)](https://www.rfc-editor.org/info/rfc6349/) | §3, §3.2, §5, §6 | Informational; establish path MTU, RTT and bandwidth, test TCP in authorized managed networks; not conformance of the socketpair fixture |
| STD-010 | [RFC 2681, A Round-trip Delay Metric for IPPM (1999)](https://www.rfc-editor.org/info/rfc2681/) | §1 | RTT combines potentially asymmetric paths; guide's application echo is not an IPPM implementation |
| DOC-075 | [Python time documentation](https://docs.python.org/3/library/time.html) | perf_counter_ns, monotonic | Elapsed interval on one clock; observed Python 3.13.5, rolling page is not a package pin |
| DOC-076 | [ESnet iperf3 invoking reference](https://github.com/esnet/iperf/blob/master/docs/invoking.rst) | -J, -P, -R, --bidir | JSON, multiple streams and direction; exact release and authorized test endpoints pending |
| DOC-077 | [MLPerf inference rules](https://github.com/mlcommons/inference_policies/blob/master/inference_rules.adoc) | §3 scenarios, quality requirements | Distinct request arrival patterns and metrics; rolling policy, no MLPerf compliance claim |

Claims PERF-01 (same-clock elapsed timing): DOC-075. PERF-02 (RTT asymmetry and path baseline): STD-009–010. PERF-03 (controlled path goodput): STD-009,DOC-076. PERF-04 (workload and quality contract): DOC-077 and prior inference crosswalk. PERF-05 (fixed-workload speedup and communication estimates): prior foundations/parallelism crosswalks. PERF-06 (nearest-rank and trial summaries): guide-defined descriptive statistics; observed raw evidence. No full-paper or correction audit added.
