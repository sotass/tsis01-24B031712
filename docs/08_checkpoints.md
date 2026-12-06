# Supervision checkpoints

No supervision meetings with the teacher took place during this project. The project was done in one
continuous period up to the deadline (2026-12-06), so no checkpoint received feedback from a supervisor.
For each checkpoint the table below records where its work is documented and what it was reviewed against
instead, so the stages can still be traced.

| Checkpoint | Supervisor meeting | Work and evidence | Reviewed against |
| --- | --- | --- | --- |
| 01 Requirements | None | [01_requirements.md](01_requirements.md), [requirements.csv](requirements.csv), [ai/exchange-01.md](../ai/exchange-01.md) | The assignment brief and the submission guide |
| 02 Design | None | [03_design.md](03_design.md), [diagrams/](diagrams/), [ai/exchange-03.md](../ai/exchange-03.md) | My own feedback on iteration 1 (too generic, too many subjects) |
| 03 Prototype | None | First output in [evidence/first_output/](evidence/first_output/), [ai/exchange-02.md](../ai/exchange-02.md) | The required `data-testid` / `data-section` markers and the translation-key check |
| 04 Quality | None | [04_testing.md](04_testing.md), [tests.csv](tests.csv), [05_ai_review.md](05_ai_review.md) | Acceptance criteria AC-01 to AC-16, Lighthouse, an agentic code review, and a classmate's look at the site |
| 05 Launch | None | [06_deployment.md](06_deployment.md), the hosted site https://batzhan.nfy.fyi, tag `v1.0` | Checks on the hosted site (HTTPS, headers, 404, 375 px) |

## What I would do differently

Show the requirements and the first prototype to the teacher before building the rest. Feedback at
checkpoint 01 or 03 is cheap; after launch every change means re-uploading and re-testing on the host.
