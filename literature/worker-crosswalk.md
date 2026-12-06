# DAI-03.03 — Worker and identity evidence

Source passages reviewed 2026-12-06. Standards and rolling project documentation support the design; they do not establish an implemented network service. Existing LIT-001, LIT-004 and LIT-012 remain conceptual research anchors. Exact runtime release pins and independent correction/errata checks remain open.

| ID | Source | URI | Locator | Supported boundary |
|---|---|---|---|---|
| STD-003 | RFC 8446 (2018), TLS 1.3 | https://www.rfc-editor.org/rfc/rfc8446.html | §4.4.2–4.4.3 | Certificate and handshake authentication; certificate validation and app authorization are separate |
| STD-004 | RFC 8785 (2020), JSON Canonicalization Scheme; Informational | https://www.rfc-editor.org/rfc/rfc8785.html | §3.1, §3.2.3 | Duplicate-key rejection and deterministic representation; this fixture does not implement JCS |
| DOC-039 | Python ssl library | https://docs.python.org/3/library/ssl.html | CERT_REQUIRED; SSLContext.check_hostname | Require client certificates and verify server hostname; tested with Python 3.13.5 |
| DOC-040 | MLX unified memory documentation | https://github.com/ml-explore/mlx/blob/main/docs/src/usage/unified_memory.rst | Unified Memory | CPU/GPU share a memory pool on Apple silicon; not a multi-host memory fabric |
| DOC-041 | llama.cpp build documentation | https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md | Metal Build; CUDA; GPU backend notes | Backend choice and build flags; exact runtime releases and model pins pending |
| DOC-042 | NATS pull consumers in depth | https://docs.nats.io/learn/jetstream/pull-consumers | Two ways to pull | Bound batch, bytes, expiry and unacknowledged work; no live broker test |
| DOC-043 | Kubernetes Assigning Pods to Nodes | https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/ | Node isolation/restriction; node affinity | Placement constraints and protected labels require configured authorizer/admission; no proof of runtime capability |

| Claim | Section | Source | Relationship |
|---|---|---|---|
| WRK-C01 | 08 §8.1 | DOC-040–041 | Native accelerator/runtime selection; capabilities must be measured |
| WRK-C02 | 08 §8.2 | DOC-043 | Kubernetes placement distinct from application admission |
| WRK-C03 | 08 §8.3 | STD-003,DOC-039 | mTLS verifies peers; application enrollment still required |
| WRK-C04 | 08 §8.4 | STD-004 | Canonicalization requirements; notification validation is not JCS |
| WRK-C05 | 08 §8.5 | DOC-042, DOC-023–025 | Pull bounds and delivery semantics; no exactly-once claim |
| WRK-C06 | 08 §8.6 | NONE | Original fixture and proposed API; empirical evidence limited to the socket-pair tests |

See [worker fixture](../examples/worker/README.md) and [test evidence](../validation/evidence/worker-fixture.txt). No model inference, hardware acceleration, broker or cluster execution is claimed.
