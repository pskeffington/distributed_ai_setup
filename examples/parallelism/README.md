# Parallelism fixtures and build preparation

## Executed CPU reference

Observed: Linux, Python 3.13.5, PyTorch 2.10.0+cpu, Gloo, two processes, exit 0. No package download or installation performed. Use an approved isolated environment with the same package version and compatible architecture. Package/wheel digest and complete environment lock remain pending. [Official install selector](https://pytorch.org/get-started/locally/) is a reference; resolve and approve exact wheel hashes before installing. Keep rendezvous and Gloo traffic within a disposable isolated host/network, not a shared or production network.

From repository root:
```sh
OMP_NUM_THREADS=1 python -m torch.distributed.run --standalone --nproc-per-node=2 examples/parallelism/ddp_fixture.py
node examples/parallelism/parallel-model.mjs
```

First command was executed from the fixture directory with the filename alone. See [transcript](../../validation/evidence/ddp-fixture.txt). The second command reproduces the pure JavaScript functions checked in the evaluation environment; Node CLI not executed for this pass. [Analytical evidence](../../validation/evidence/parallel-analytical.json).

## Deployment progression

1. Freeze approved OS, PyTorch, driver, backend, image/wheel digest and model/fixture hashes. Verify CPU test independently on each intended platform.
2. Run a single-host approved accelerator test with one process per assigned compatible GPU. Verify exact device and process mapping, collectives and numeric tolerance. No privileged container or Docker socket.
3. Only after network and worker acceptance, define a separate disposable multi-node rendezvous and scoped traffic rules. Use exact version docs for rank topology and launch parameters. Verify identity and network isolation, consistent checkpoint and data partition, bounded timeout and failure behavior.
4. Establish a single-device reference, then compare DDP, tensor and pipeline outputs/gradients at fixed configuration and tolerances. Record communication bytes and time independently from compute; compare fixed workload and scaled workload separately.
5. Move to the [K3s reference](../k3s/README.md) only after GPU allocation and network policies are independently validated. No runnable multi-GPU manifest or image is provided in this pass. Capture actual Docker/container or cluster configuration, process group results and profiling evidence per [walkthrough](../../walkthrough/README.md).

See [acceptance protocol](../../validation/parallelism-acceptance.md). No live AI training cluster was deployed.
