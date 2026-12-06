# Other agents and tools

The kit is plain files, so any agent that reads files can use it. The entry point for every agent is `AGENTS.md` at the repo root.

| Tool | How it finds the kit | What to do |
|---|---|---|
| **OpenAI Codex** (CLI or cloud) | Reads `AGENTS.md` automatically | Open the repo and ask; name a workspace for staged jobs |
| **Cursor** | Reads `AGENTS.md` as project rules | Open the repo as a project; mention files with `@` when you want them used |
| **GitHub Copilot** (chat and coding agent) | Reads `AGENTS.md` in the repo | Open the repo; for chat, reference `AGENTS.md` and the guide for the job |
| **Gemini CLI** | Reads `GEMINI.md` by default | Set `"contextFileName": "AGENTS.md"` in `.gemini/settings.json`, or start the chat with "Read AGENTS.md first" |
| **Windsurf, Zed, Cline, Aider and others** | Varies | Point the tool's rules or instructions file at `AGENTS.md`, or paste it in |
| **Gemini Gems, Copilot agents, any chat assistant** | Doesn't read files from a repo | Use `instructions.md` as the instructions and upload `bundle/` as knowledge |
| **A design tool with AI (Figma, Canva)** | Doesn't read the rules | Use the tokens (`design-system/tokens/`), the logo files and the brand guide; paste the writing rules into its prompt |

## If a tool reads only one file

Give it `bundle/01-core.md`: the rules that always apply, the brand guidelines, the voice and the No slop guide in one file.

## Working across tools

- The rules don't change between tools, so output from one can be checked in another: write in ChatGPT, then run `node writing/lint.mjs` locally.
- Keep generated work out of the kit. Client work lives in the client's own folder or repo; outputs from the workspaces stay out of git.
