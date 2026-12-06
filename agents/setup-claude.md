# Claude

Three ways to use the kit with Claude, from the most capable to the quickest.

## Claude Code (full kit: files, tools, rendering)

Clone the repo and start Claude Code in it:

```bash
git clone https://github.com/DLR2004/softechinfra-kit.git
cd softechinfra-kit
claude
```

`CLAUDE.md` loads automatically and points Claude to `AGENTS.md` (the rules) and `CONTEXT.md` (the routing). Ask for work the way you'd ask a colleague; for staged jobs say which workspace ("Use the document workspace to make release notes from these commits").

### As a skill, from any folder

The repo is also a Claude Code skill (`SKILL.md` at its root). Put it in your skills folder and every session can use it:

```bash
git clone https://github.com/DLR2004/softechinfra-kit.git ~/.claude/skills/softechinfra-kit
```

Update it with `git -C ~/.claude/skills/softechinfra-kit pull`.

## Claude Projects on claude.ai (writing and documents)

1. Create a project, open **Project instructions** and paste everything below the line in `instructions.md`.
2. Add every file in `bundle/` to the project's knowledge, plus the logo PNGs and `design-system/tokens/tokens.json` if you want visuals.
3. Start chats in the project. Claude can write HTML artifacts in the brand; check them against the brand rules before using them.

## One-off chats

Attach `bundle/01-core.md` (the rules, the brand and the voice) and say what you need. Attach the bundle for the job as well (writing, documentation, product UI or video).

## Tips

- Claude follows the workspaces well: name the workspace and let it stop at each checkpoint.
- Ask it to run `node writing/lint.mjs` on anything it writes in Claude Code.
- For screens inside a product demo, point it at `product-ui-kit/` and the demo workspace.
