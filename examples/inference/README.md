# Inference analytical fixture and serving preparation

Run from the repository root with a Node.js release supporting ES modules:

```sh
node examples/inference/memory-model.mjs
```

The same functions and assertions were executed in a JavaScript evaluation environment during this pass. See [observed result](../../validation/evidence/inference-analytical.json). Node CLI execution itself was not tested. [Scenario CSV](../../diagrams/20.csv) is generated from the returned scenarios. All values are illustrative, not measured. The fixture uses checked integer arithmetic within JavaScript's safe integer range. It does not implement a model, GPU scheduler or attention kernel.

## Runtime setup gate

For a single authorized disposable serving profile, select a supported runtime release and an immutable model revision; record artifact SHA-256, tokenizer, quantization, license and backend. Use the existing [Docker walkthrough](../../walkthrough/README.md) or native runtime installation guidance. For a supported Linux vLLM container, consult [official Docker instructions](https://docs.vllm.ai/en/stable/deployment/docker/), resolve an approved architecture-specific image digest, and verify driver/runtime compatibility. Review upstream examples rather than executing their floating tags, public port mappings, host IPC, or broad host mounts. Keep the endpoint isolated and enforce identity at the actual trust boundary. Exact runtime CLI arguments, image digest, model revision and GPU devices remain unselected; no launch command is claimed runnable.

Once approved, record the exact version-specific serve command, service readiness, authenticated single-request output, resource readings and stop/recovery. Then use the release's [benchmark CLI](https://docs.vllm.ai/en/stable/benchmarking/cli/) to execute the protocol in Chapter 9; preserve the command, raw per-request metrics, unsuccessful requests, elapsed interval, configuration hashes and repeated-trial records. The [upstream performance dashboard](https://docs.vllm.ai/en/stable/benchmarking/dashboard/) is a visual reference for workload-specific performance comparisons, not evidence for this guide. See [acceptance](../../validation/inference-acceptance.md).

No Docker, Kubernetes, model or accelerator was executed in this pass.
