# Softechinfra kit: instructions for agents

You are working in Softechinfra's kit: the brand, the writing system, the documentation system, the product UI kit and the video system, in one repository. Softechinfra is a software and AI company, founded in India in 2017, with clients in six countries. We design the solution, build the software and the AI inside it, and keep it running.

Read this file first. Then go to `CONTEXT.md` to find the files for your task, and load only those.

## Rules that always apply

1. **Facts.** Only the facts in `design-system/brand/brand-guidelines.md` ("Facts we can state"), word for word. Never invent a number, client, quote, testimonial, rating, award or result. If you need one you don't have, leave a visible gap (`[NEEDED: …]`) and ask.
2. **Client stories** only on the website and in proposals, never in social posts. No posts about TalkCaptain or TalkDrill.
3. **Prices** never on public pages or posts. Proposals and quotes state currency, tax and validity.
4. **Voice.** Plain, specific, professional. British English, sentence case, active voice, one call to action. Canonical rules: `design-system/brand/voice-and-copy.md`.
5. **No slop.** Nothing from `writing/no-slop.md`: no hype words, warm-up openers, contrast reveals, em dashes, emoji or exclamation marks. Run `node writing/lint.mjs <file>` on anything you write.
6. **Name.** Softechinfra: one word, capital S only.
7. **Logo.** Only the files in `design-system/logo/`. Never typed in a font, recoloured, stretched, or put in a badge or circle.
8. **Look.** Evergreen `#0F7B55` is the only accent, on cream `#F6F5F1`, white and ink `#121317`. Host Grotesk, 500 for headings and 400 for text, never 700. No gradient washes, AI glows, glossy 3D or stock photos.
9. **Product demos** use `product-ui-kit/` and stay honest: made-up data labelled Sample, simulated actions labelled Demo mode, real client data labelled Their data with its source.
10. **Clients stay apart.** A client's names, data, colours and copy never go into this kit. Their work lives in their own folder or repo.
11. **Legal details.** Ask before printing the company's registered name, address or tax numbers on anything.
12. **Check your work** before you hand it over: `writing/review.md` for text; the audit in the stage you're running for everything else.

## Folder map

```
softechinfra-kit/
├── AGENTS.md          you are here: the rules
├── CLAUDE.md          loads this file for Claude Code
├── CONTEXT.md         task routing: which files to load
├── SKILL.md           makes the repo a Claude Code skill
├── design-system/     the brand: logo, colour, type, tokens, layout, components, motion, templates, A4 documents
├── writing/           the writing system: no slop, mechanics, channel guides, examples, review, the linter
├── documentation/     the documentation system: principles, document types, formats, diagrams, templates
├── product-ui-kit/    React 19 + Tailwind 4 parts for the inside of product demos, with samples and docs pages
├── video/             the video system: HTML compositions, the renderer, templates and renders
├── workspaces/        staged pipelines: write, document, video, demo, design
├── agents/            setup for ChatGPT, Claude and other tools; instructions; knowledge bundle; recipes
└── tools/             small helpers: copy a template, render a still, build the bundle, check the repo
```

## How work flows

- **Quick jobs** (a line, a short reply, a button label): load the area's `CONTEXT.md`, do it, run the linter.
- **Jobs that matter** (anything public, anything for a client): run the matching workspace in `workspaces/`, stage by stage, stopping at each checkpoint.
- **Learn from the guides, not from old outputs.** Never copy the style of a previous piece of work; follow the reference files.

## Triggers

| Say | The agent |
|---|---|
| `status` | Shows each workspace's stages as COMPLETE or PENDING (see `workspaces/CONTEXT.md`) |
| `next` | Runs the next pending stage in the current workspace |
| `lint <file>` | Runs `node writing/lint.mjs <file>` and fixes what it finds |
