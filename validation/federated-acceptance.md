# Federated acceptance — DAI-04.03

| ID | Case | Status |
|---|---|---|
| FLA-01 | Weighted aggregation and one-step central equivalence | PASS — numerical fixture |
| FLA-02 | Multi-step drift, proximal variant and biased participation | PASS — synthetic scalar scenario |
| FLA-03 | Reject duplicate, stale round/base, invalid count, nonfinite values and insufficient cohort | PASS — finite input checks |
| FLA-04 | Approved runtime, image hashes, identities and data manifest | NOT RUN |
| FLA-05 | Fixed IID-style/non-IID partition evaluation with held-out metrics | NOT RUN |
| FLA-06 | Concurrent, duplicate, revoked and cross-tenant updates against durable round authority | NOT RUN |
| FLA-07 | Dropout, minimum cohort, failed-round rollback and restart recovery | NOT RUN |
| FLA-08 | Measured bytes, elapsed time, local work, resource use and repeated trials | NOT RUN |
| FLA-09 | Secure aggregation protocol threat-model and threshold/dropout checks | NOT RUN |
| FLA-10 | DP protected-unit, mechanism and accountant independent review | NOT RUN |
| FLA-11 | Docker/K3s network and data-boundary checks, actual captures | NOT RUN |
| FLA-12 | Model update validation and poisoning/utility evaluation | NOT RUN |

15 numerical assertions passed in the JavaScript evaluation environment. [Evidence](evidence/federated-analytical.json). No privacy, authentication, model-scale or deployment guarantee. Independent review pending.
