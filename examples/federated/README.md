# Federated numerical fixture

From the repository root, use Node.js supporting ES modules:

```sh
node examples/federated/fedavg-fixture.mjs
```

The functions and assertions were executed in a JavaScript evaluation environment. Node CLI execution is not recorded. [Observed numerical evidence](../../validation/evidence/federated-analytical.json), [scenario CSV](../../diagrams/22.csv). No external dependency, real dataset or model. The aggregate function validates a finite scalar update and round/base fields; it does not authenticate clients, validate actual sample counts, persist round state or implement secure aggregation.

The deliberately biased drop-B experiment lowers its minimum cohort to one; do not copy that setting to real federation. No privacy guarantee. Proximal local steps are a guide-derived weighted variant, not exact FedProx replication.

## Future isolated build

1. Select and approve exact Flower release and dependency/image hashes, CPU-compatible architecture, training-code and synthetic data manifest.
2. Review the [official Flower strategy tutorial](https://flower.ai/docs/framework/tutorial-series-use-a-federated-learning-strategy-pytorch.html); run only the version-matched synthetic simulation after reviewing dataset downloads and resource limits. Do not connect to existing networks or production data.
3. Split the synthetic data into two independent approved container volumes; use coordinator and worker identities, scoped access and declared cohort/failure policy. Verify no raw training records leave the client boundary and record transport byte counts. Locality is not a DP or secure aggregation test.
4. Port to K3s only after prior network/worker/cluster acceptance. Verify the actual CNI, storage policy and workload identity. No deployable Flower image or manifest is supplied at this stage.
5. Capture actual round, accepted cohort, metrics, failures and recovery screens; see [walkthrough](../../walkthrough/README.md) and [acceptance](../../validation/federated-acceptance.md).
