# IMP-02 — Dependency acquisition procedure

Status: preparation only. Existing [Compose lock](../examples/compose/versions.lock.json) and [K3s lock](../examples/k3s/versions.lock.json) remain unchanged.

Source inspection (2026-12-06): [official PostgreSQL image](https://hub.docker.com/_/postgres) lists 18.7; [official NATS image](https://hub.docker.com/_/nats) lists 2.15.3-alpine. The [Docker Hub PostgreSQL tag page](https://hub.docker.com/_/postgres/tags?name=18) displays abbreviated per-platform digests. Do not promote prefixes to complete hashes. Hub API endpoints for the exact tags were inaccessible in this pass. No resolved image digest is asserted.

## Acquisition in an approved connected environment

1. Identify exact Linux amd64/arm64 target and approved Docker Engine, Compose and Buildx versions. Record OS, architecture, package source and approved artifact checksums.
2. Query registry metadata using the reviewed client. The following are read-only metadata inspection commands; no pull, installation or container start is implied.

```sh
docker buildx imagetools inspect docker.io/library/postgres:18.7
docker buildx imagetools inspect docker.io/library/nats:2.15.3-alpine
```

3. Record the complete index digest from the response. Reinspect the immutable repository@sha256 reference and record each intended linux/amd64 and linux/arm64 platform manifest digest and variant. Verify raw descriptor bytes with a registry client that preserves exact bytes; do not hash pretty-printed JSON or console output. Record config and layer digests separately. Exclude attestations from runnable platform selection; retain provenance descriptors for review.
4. Verify publisher identity and available provenance/attestations, software inventory, license and advisory disposition. Record acquisition UTC, source URLs, raw descriptor evidence, target platform, digest and independent reviewer. Use an approved platform-compatible immutable reference in Compose only after acceptance; test actual selected image identity and architecture in the isolated smoke profile.
5. Verify K3s release assets against the already recorded four publisher SHA-256 values after approved acquisition. Select and verify a separate nonroot arithmetic workload image; do not reuse a database image as an arithmetic fixture.

References: [Docker image digest documentation](https://docs.docker.com/dhi/explore/security-concepts/digests), [OCI image index specification](https://github.com/opencontainers/image-spec/blob/main/image-index.md), [OCI image manifest specification](https://github.com/opencontainers/image-spec/blob/main/manifest.md). Rolling documentation is not a release lock. No verified registry response, package provenance, SBOM or artifact bytes acquired in this pass.

G00 independent verification remains a prerequisite to G02 acceptance. No runtime changes.
