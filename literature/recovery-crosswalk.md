# DAI-07.01 — Multi-site recovery evidence

Reviewed 2026-12-06. Source types and evidence limits:

| ID | Source | Locator | Supported relationship |
|---|---|---|---|
| LIT-023 | Gilbert & Lynch (2002), Brewer's conjecture and the feasibility of consistent, available, partition-tolerant web services. ACM SIGACT News 33(2), 51–59. [DOI](https://doi.org/10.1145/564585.564601) | [NYU-hosted author-format copy](https://cs.nyu.edu/~apanda/classes/sp25/papers/gilbert02brewers.pdf), PDF pp.2–4, §2.1–2.3, §3.1 Theorem 1; no printed pagination in copy | Atomic consistency and availability cannot both be guaranteed in the specified asynchronous read/write model with arbitrary message loss. Not a proof of the guide's protocol. Publisher landing page inaccessible; [independent university bibliographic record](https://apice.unibo.it/bin/view/Publication/CapproofSigactnews33) confirms identity. Correction audit pending. |
| STD-011 | NIST SP 800-34 Rev.1, updated November 2010, [final record](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) | Official abstract and publication history; DOI 10.6028/NIST.SP.800-34r1 | Contingency planning and business impact prioritization; full text not reviewed, no compliance claim. |
| DOC-078 | [PostgreSQL 18 failover](https://www.postgresql.org/docs/18/warm-standby-failover.html) | §26.3 | Prevent concurrent primaries; external failure detection and fencing required; promotion does not restore redundancy. |
| DOC-079 | [K3s backup and restore](https://docs.k3s.io/datastore/backup-restore) | SQLite, external datastore, embedded etcd sections; updated Dec 4, 2026 | Datastore-specific recovery; preserve original server token securely. |
| DOC-080 | [etcd v3.6 disaster recovery](https://etcd.io/docs/v3.6/op-guide/recovery/) | Restoring a cluster; revision difference, revision bump, updated membership | Quorum loss stops updates; restored logical cluster and watch/cache invalidation require planning. Do not apply generic etcd commands to embedded K3s without version-specific review. |

Claims MS-01: §16.1, LIT-023 and prior LIT-012 (partition limits, conceptual). MS-02: §16.2–3, guide-derived site topology and fenced execution. MS-03: §16.4, DOC-078–080, backend-specific recovery. MS-04: §16.5, STD-011 and Chapter 13 (recovery planning). MS-05: §16.6, original state simulation. No empirical replication or production acceptance.
