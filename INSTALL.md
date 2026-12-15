# Install May Design

May Design follows the [Agent Skills specification](https://agentskills.io/specification). Install the entire skill directory, not just SKILL.md. It supplies guidance, not an agent runtime; it does not grant access to tools or services.

## One command

From your project's root:

```sh
npx skills add May5921/May-Design --skill may-design
```

This uses the external [skills CLI](https://github.com/vercel-labs/skills), which lets you choose a supported agent. Review the source before installing. Use `-g` for user-level installation only when desired. To preview available skills, append `--list`. The installer syntax is documented upstream; end-to-end installation has not yet been executed in our release environment.

## Manual installation (no npm)

Clone the repository, then copy the entire `skills/may-design` directory into the relevant skill root, preserving its directory name.

| Host | Project skill root | Documentation |
| --- | --- | --- |
| Pi | .agents/skills/ | [Pi](https://docs.pi.dev/latest/skills) |
| Codex | .agents/skills/ | [Codex](https://developers.openai.com/codex/skills/) |
| Claude Code | .claude/skills/ | [Claude Code](https://code.claude.com/docs/en/skills) |
| OpenCode | .opencode/skills/ | [OpenCode](https://opencode.ai/docs/skills) |
| Gemini CLI | .agents/skills/ | [Gemini](https://geminicli.com/docs/cli/skills/) |

Do not overwrite a modified copy without backing it up. Start a fresh session, inspect the host's skill list if available, and explicitly request: "Use may-design to review this interface. Preserve behavior and verify the actual task path." Check whether the host discovered and loaded the skill; do not infer activation from a successful copy. On hosts without skills, point the agent to [AGENTS.md](AGENTS.md) in a local checkout. Avoid copying project-specific constraints into unrelated applications.

Compatibility: documented discovery paths; host activation and model output quality remain unverified as of 2026-12-15. Versions and permissions may differ.
