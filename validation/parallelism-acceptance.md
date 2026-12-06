# Parallelism acceptance — DAI-04.02

| ID | Case | Status |
|---|---|---|
| P01 | Unequal-shard DDP gradient versus serial reference, both ranks | PASS, actual two-rank CPU fixture |
| P02 | Ring volume, time and boundary cases | PASS, analytical checks |
| P03 | Pipeline schedule utilization, invalid inputs | PASS, analytical checks |
| P04 | Approved package/image, target hardware and driver identity | NOT RUN |
| P05 | Single-GPU and multi-GPU gradient equivalence | NOT RUN |
| P06 | Tensor-sharded output and gradient vs unsharded reference | NOT RUN |
| P07 | Pipeline microbatch output and update vs serial reference | NOT RUN |
| P08 | Multi-host identity, rendezvous and scoped collective traffic | NOT RUN |
| P09 | Measured communication volume, overlap and memory peaks | NOT RUN |
| P10 | Repeated fixed/scaled workload throughput and tail latency | NOT RUN |
| P11 | Rank failure, bounded timeout, checkpoint and retry recovery | NOT RUN |
| P12 | Container/K3s device allocation, isolation and cleanup | NOT RUN |

See [CPU transcript](evidence/ddp-fixture.txt) and [analytical output](evidence/parallel-analytical.json). Record exact environment, hashes, command/exit, topology, precision, data partition, tolerance, repeated trials and failure observations for later cases. No extrapolation from CPU fixture to GPU throughput.
