<p align="center"><img src="assets/may-mark.svg" width="64" height="64" alt="May Design"></p>

<h1 align="center">May Design</h1>
<p align="center"><strong>Less decoration. Better interaction.</strong></p>
<p align="center">An open design system and Agent Skill for AI-built interfaces.</p>
<p align="center"><a href="README.zh-CN.md">简体中文</a> · <a href="INSTALL.md">Install</a> · <a href="showcase/">Examples</a> · <a href="tests/evals/public-benchmark.md">Evaluation</a></p>

## Design is a decision, not a template

AI can implement a screen in minutes. It can also turn every object into a card, every action into a pill, and every state into a color. May Design helps agents make more deliberate decisions about structure, hierarchy and interaction, while preserving the product's real behavior.

- **Open pages, meaningful boundaries.** Use alignment, space and dividers before adding containers.
- **Lines for navigation, shapes for actions.** Choose controls by what they do.
- **Quiet static content, clear dynamic feedback.** Start with neutral colors; use accent and semantic color for a reason.
- **Restrained by default, prominent on demand.** Reveal secondary complexity without hiding necessary actions.
- **Consistent semantics, distinct products.** Preserve the product's identity, platform and business constraints.

These are defaults, not a ban on cards, colors or rounded corners. Evidence can justify a different choice. May is independent of Google; Material 3 supplies default component semantics and Material 3 Expressive is used where appropriate.

## Install

```sh
npx skills add May5921/May-Design --skill may-design
```

Choose your coding agent in the installer. See [installation instructions](INSTALL.md) for Pi, Codex, Claude Code, OpenCode and Gemini CLI, and a manual offline-copy option. Installation syntax is documented upstream; independent activation tests are pending.

Try this in an existing project:

> Use may-design to refine the mobile interface. Preserve business behavior, permissions and existing component contracts. Show the task path, make the smallest effective changes, and test the result.

## See the difference

| Workflow | Design decision |
| --- | --- |
| Remote coding | Make session state legible without surrounding every item with heavy containers. |
| File browsing | Put content in a continuous list; reveal contextual actions when needed. |
| Feed reading | Let the title and source lead; avoid turning an article into a dashboard. |

[Open the interactive comparison locally](showcase/index.html) after cloning, or read the [case notes](showcase/README.md). Both sides are original, illustrative fixtures inspired by real open-source workflows; neither is an actual upstream screenshot or a model-generated benchmark output.

## What's included

| Resource | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Canonical agent entry point and constraint hierarchy |
| [PRINCIPLES.md](PRINCIPLES.md) | Design decisions and anti-overdesign guidance |
| [FOUNDATIONS.md](FOUNDATIONS.md) | Visual hierarchy, state, spacing and color |
| [COMPONENTS.md](COMPONENTS.md) | Component semantics |
| [INTERACTION.md](INTERACTION.md) | Task paths and interaction decisions |
| [PATTERNS.md](PATTERNS.md) | Page composition |
| [REVIEW.md](REVIEW.md) | Review and acceptance |
| [skills/may-design](skills/may-design/) | Portable Agent Skill |
| [Product references](references/product-atlas/README.md) | Evidence and design references |

The canonical detailed guidelines are currently written in Chinese. English release documentation is available; a full English translation is not yet included. Read references on demand rather than injecting the whole library into every task. The Skill uses the existing project stack; it is not a replacement component framework.

## Evidence, not promises

[Evaluation protocol](tests/evals/public-benchmark.md) · [Existing task suite](tests/evals/README.md) · [Actual tool fixture results](tests/evals/round-001.md).

Independent model A/B runs are **not yet available**. The existing browser fixture tests cover a specific audit function, not model design quality. We welcome reproducible baseline/candidate contributions.

## Contribute

Open an issue with a real task, baseline, candidate, constraints and verification steps. Improve canonical documents rather than accumulating competing rules. After editing them, run `python scripts/sync-skill.py` and `python scripts/sync-skill.py --check`. See [AGENTS.md](AGENTS.md) for the decision hierarchy and [NOTICE.md](NOTICE.md) for attribution.

## License

[MIT](LICENSE) for original May Design materials; third-party assets retain their respective terms. See [NOTICE](NOTICE.md). This is an independent project, not a Google product. Historical asset and dependency review is still pending before a packaged release.
