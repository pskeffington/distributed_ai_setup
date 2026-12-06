# Reference dependency register

Baseline: DAI-06.02; existing lock files remain authoritative for recorded candidates. This register is not a resolved software bill of materials (SBOM).

| Component | Recorded identity | Status / missing evidence |
|---|---|---|
| Linux VM / macOS worker | Architecture-specific target | OS/kernel, driver, OS image and support checks pending |
| K3s and bundled components | [Release lock](../examples/k3s/versions.lock.json) | Recorded release and four publisher hashes; actual verification and advisories pending |
| Docker Engine / Compose | [Compose lock](../examples/compose/versions.lock.json) | Exact versions missing |
| PostgreSQL / NATS | Candidate tags in Compose lock | Immutable platform digests, runtime test and license review missing |
| K3s workload | Placeholder in release lock | Approved nonroot image digest missing |
| Python / OpenSSL | Observed fixture versions in transcripts | Target runtime and package provenance pending |
| Node.js | ES module examples | Exact tested CLI release pending |
| PyTorch CPU | Observed 2.10.0+cpu fixture | Exact wheel, transitive lock, target checks pending |
| MCP / Inspector | Protocol revision in Chapter 12 | Compatible SDK and Inspector package locks missing |
| Identity issuer / policy authority | Proposed interfaces | Product selection, version, implementation and key lifecycle pending |
| Dispatcher / publisher / artifact gateway | Proposed interfaces | Integrated implementation absent |
| Object storage / CSI / backups | Candidate interface docs | Backend and driver versions, restore validation pending |
| MLX / llama.cpp / vLLM / Flower | Candidate runtime documentation | Runtime, model, tokenizer, backend and dependency locks pending |

Each selected component requires source URL, release/version, target platform, full digest, acquisition and verification record, license, advisory review, dependency/SBOM record and reviewer. No claim of verified source provenance from a digest alone. Recheck before use.

[IMP-02 acquisition procedure](dependency-acquisition.md) distinguishes index, platform manifest and config digests. Candidate tags rechecked; existing unresolved locks remain unchanged.
