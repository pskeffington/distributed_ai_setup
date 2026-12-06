# 2. Network communication mathematics

DAI-01.02 — draft, source-page review. Not benchmark evidence.

## 2.1 LogP

LIT-008 report version, section 3, printed/PDF page 5 defines L (upper bound on small-message latency in the absence of stalls), o (processor busy time per send or receive), g (minimum interval between consecutive sends or receives), P (processor-memory modules). Time units in the source are processor cycles. Its bounded in-flight capacity is ceil(L/g) messages per source or destination, as visually checked in the report; asynchronous arrivals need not preserve order. Basic LogP uses small messages and abstracts physical topology. A percentile measured over an Ethernet/VPN link is not a proven worst-case bound. Do not equate gap in cycles with bytes/s without a message-size conversion.

## 2.2 Bulk communication

LIT-009 section 2.2, printed p.118 (PDF page 2), uses T(m)=beta*m for large messages, where beta is time per unit data. The source neglects startup and reduction compute. Guide approximation T(B)=alpha+B/R adds startup alpha in seconds and effective payload throughput R in bytes/s; B in bytes. This is not the original LogP equation.

## 2.3 Ring all-reduce

LIT-009 printed p.120 (PDF page 4), Lemma 5 and section 4.1/Fig.1: minimum time bound T(ceil(2(N-1)X/N)*itemsize), under Lemma 4 (p.119) and the linear communication model: independent, uncompressed items with one item as the minimum unit of communication; X is item count and itemsize is bytes/item. Reduce-scatter then all-gather; associative and commutative reduction, one network port per node in the stated optimality argument, contention-free logical ring. Floating point rounding can depend on reduction order. The source does not establish optimality on arbitrary reference deployment networks.

Guide-derived approximation for P identical workers, B bytes per worker divisible into P equal chunks: each of 2(P-1) rounds sends B/P bytes, with simultaneous full-duplex neighbor exchanges. Thus V=2(P-1)B/P bytes sent per worker (receive volume separately equals V), and T_ring=2(P-1)*alpha+V/R seconds assuming sequential rounds, homogeneous effective links, no contention, no reduction computation or overlap. P=1 gives zero communication; P=2 gives B bytes; as P increases V approaches 2B. This is an illustrative model, not a universal lower bound or a verbatim source formula.

[Figure 15](../diagrams/15.md) and [scenario CSV](../diagrams/15.csv) illustrate logical topology and idealized costs. For four workers with 1 GB decimal tensor, 1 Gbit/s effective payload rate, and 0.1 ms startup per round: V=1.5 GB, T=12.0006 s. At 10 Gbit/s effective payload rate, T=1.2006 s. These rates are assumed effective goodput, not advertised NIC speed or measured performance. A switched physical star can support a logical ring; uplink contention must be measured.

## 2.4 Engineering application

Prioritize independent inference jobs on mixed Mac/Linux workers and WAN links. Consider collective training only after compatible runtimes and accelerators are verified, topology and communication measured, and the workload budget can accommodate synchronization. Do not split a model based on aggregate memory alone.

## 2.5 Measurement plan

Authorized disposable endpoints only: measure application RTT (do not assume RTT/2 is one-way latency without symmetry), payload goodput across message sizes, concurrent-flow contention, packet loss, CPU overhead and tail latency. Compare local Ethernet, approved routed site path and optional overlay separately. Record runtime, device, link, message size, direction, concurrency and repeated trials. Validate collective outputs against local reference with predeclared floating-point tolerance. No tests on live infrastructure or empirical benchmarks performed.

## Source crosswalk

LIT-008: Cornell-hosted report copy section 3 p.5, visually inspected; proceedings pagination not assumed. LIT-009: publisher identity and original journal PDF pp.118,120 visually inspected. Correction status and independent mathematical review pending. No PDFs redistributed.

[Claim-level crosswalk CW-009–012 and CW-022](../literature/crosswalk.md).

**Related figures:** [Figure 01](../diagrams/01.md) · [Figure 03](../diagrams/03.md) · [Figure 04](../diagrams/04.md) · [Figure 13](../diagrams/13.md)

---

[Previous: 01](./01-foundations.md) · [Contents](../README.md) · [Source index](../literature/README.md) · [Next: 03](./03-distributed-systems.md)
