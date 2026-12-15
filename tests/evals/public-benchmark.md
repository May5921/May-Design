# Public benchmark protocol

Status: **not run** (2026-12-15). No independent Pi, Codex, Gemini or DeepSeek executor was available in the release environment. See the [existing evaluation suite](README.md) and [actual tool fixture results](round-001.md); the latter does not measure model quality.

## Study

For each exact model version and host, use the same pinned project fixture, user task, tool permissions, token/time limit, dependency cache and clean workspace. Randomize order. A = no May Design; B = May Design loaded with the same user task. At least three independent repetitions per condition. Record activation and files read; a failed activation is an outcome, not a hidden exclusion. Keep the benchmark evaluation criteria out of the execution prompt. Do not compare models using different budgets as though they were paired.

Use E01/E02/E05/E06/E08 in the existing suite and an independent held-out task from a reviewer. Include a mobile session list, file browsing and feed reading task in future real upstream evaluations. Record baseline and candidate screenshots at 360, 390, 430 and 1280 CSS pixels. Preserve all actions, actual states and business data. Test keyboard focus and task recovery.

Hard gate: no broken action, invented data/permissions, inaccessible control or business regression. Blind reviewers rate discoverability, efficiency, hierarchy, visual coherence and recovery, independently on a 1–5 scale. Publish each dimension and hard-gate failure; do not collapse them into a marketing score. Report task success, elapsed time, input/output tokens, costs when available, failure modes and confidence limits separately.

## Results

| Model / exact version | Baseline | With May | Status |
| --- | --- | --- | --- |
| DeepSeek | — | — | Not run |
| GPT / Codex | — | — | Not run |
| Gemini | — | — | Not run |
| Claude | — | — | Not run |

For each run retain commit, prompt, model/host version, settings, activation trace, test output, screenshots and blinded review. Sanitize secrets and personal data before publication. No claims of improvement until results exist.
