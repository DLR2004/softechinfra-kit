<p>
  <img src="design-system/logo/svg/softechinfra-logo.svg" alt="Softechinfra" width="220">
</p>

# Softechinfra kit

The brand, the words, the documents, the product screens and the videos of Softechinfra, in one repository that people and AI agents can both work from.

Softechinfra is a software and AI company, founded in India in 2017, with clients in six countries. We design the solution, build the software and the AI inside it, and keep it running. This kit is how everything we make looks, reads and holds together.

[![The kit film: a sample screen switching accent from Evergreen to Ocean to Violet, its Sample label visible](video/renders/kit-film-16x9-preview.gif)](video/renders/kit-film-16x9.mp4)

*From the kit film (38 s, no sound). [Watch it](video/renders/kit-film-16x9.mp4), or the [9:16 cut](video/renders/kit-film-9x16.mp4).*

## What's inside

| Area | What it gives you | Start here |
|---|---|---|
| **Brand** | The Turn logo in every colourway, Evergreen and the palette, Host Grotesk, tokens (CSS, Tailwind, JSON), layout, components, motion, social and email templates | [`design-system/`](design-system/README.md) · [visual guide](design-system/index.html) |
| **Documents** | A4 templates for letters, proposals, user guides, release notes and SOPs, with fonts and logo embedded; one command to a PDF | [`design-system/documents/`](design-system/documents/README.md) |
| **Writing** | The voice, the No slop guide, house style, eight channel guides, before-and-after examples, a review checklist and a linter | [`writing/`](writing/CONTEXT.md) |
| **Documentation** | How our guides, help centres, API references, release notes, runbooks and handovers work; a diagram theme; twelve templates | [`documentation/`](documentation/CONTEXT.md) |
| **Product UI** | React 19 + Tailwind 4 parts for the screens inside product demos, an accent you can set to a client's colour, honest-demo labels, three sample apps and a sample help centre | [`product-ui-kit/`](product-ui-kit/README.md) · [visual guide](product-ui-kit/index.html) |
| **Video** | An HTML-to-MP4 renderer, the kit film, and title, lower-third, end-card and caption templates | [`video/`](video/README.md) |
| **Workspaces** | Staged pipelines for writing, documents, video, demos and design, each stage with its inputs, checkpoints and checks | [`workspaces/`](workspaces/CONTEXT.md) |
| **Agents** | Setup for ChatGPT, Claude, Codex, Cursor and others; a paste-in system prompt; the kit as six knowledge files; prompt recipes | [`agents/`](agents/CONTEXT.md) |

## Use it with

- **Claude Code:** clone the repo and run `claude` in it. `CLAUDE.md` loads the rules. Or clone it into `~/.claude/skills/softechinfra-kit` to use it from any folder. See [`agents/setup-claude.md`](agents/setup-claude.md).
- **ChatGPT:** make a custom GPT or Project with [`agents/instructions.md`](agents/instructions.md) as its instructions and [`agents/bundle/`](agents/bundle) as its knowledge. See [`agents/setup-chatgpt.md`](agents/setup-chatgpt.md).
- **Codex, Cursor, Copilot, Gemini and others:** they read [`AGENTS.md`](AGENTS.md). See [`agents/setup-other-agents.md`](agents/setup-other-agents.md).
- **People:** open the two visual guides in a browser, and read the area you need.

## Try it

```bash
node writing/lint.mjs my-post.md --public                 # check text against the writing system
sh design-system/documents/pdf.sh proposal.html out.pdf    # an A4 document to PDF (Chrome)
sh tools/still.sh share.html share.png 1200 630            # an HTML design to a 2x PNG (Chrome)
cd video && npm install && node render.mjs title-card --params params/title-card.json   # a title card to MP4
cd product-ui-kit && npm install && npm run dev            # the product UI playground on port 3310
```

Node 18 or later and Google Chrome are all the tools need; the product UI kit and the video renderer install their own packages.

## The rules, in brief

The full list is in [`AGENTS.md`](AGENTS.md). The ones that matter most:
1. **Real facts only.** Numbers and claims come from the facts table in the brand guidelines, word for word. Nothing is invented.
2. **Plain words.** British English, sentence case, no hype, no em dashes, no emoji. The linter checks.
3. **One accent.** Evergreen `#0F7B55` on cream, white and ink, set in Host Grotesk.
4. **The logo is a file,** never retyped, recoloured or put in a badge.
5. **Honest demos.** Made-up data says Sample; simulated actions say Demo mode.

## How it's organised

The repository follows the Interpretable Context Methodology (ICM): the folders are the instructions. An agent reads `AGENTS.md` (the rules), then `CONTEXT.md` (where to go), then one area's `CONTEXT.md` or one stage's contract, and loads only the files that names. Every stage writes to its own `output/` folder, where a person can read and edit the work before the next stage. Credit: [ICM by Jake Van Clief](https://github.com/RinDig/Interpretable-Context-Methodology).

## Licence

All rights reserved. You may read the kit and use it to make material for Softechinfra; anything else needs written permission. Host Grotesk is under the SIL Open Font License, and the partner logos belong to their owners. Details in [`LICENSE.md`](LICENSE.md).

Changes: [`CHANGELOG.md`](CHANGELOG.md) · [softechinfra.com](https://www.softechinfra.com)
