---
name: softechinfra-kit
description: Softechinfra's complete kit for anything made under the Softechinfra name or inside a Softechinfra product demo. Covers the brand (logo, colours, Host Grotesk, tokens, templates, A4 documents), the writing system (voice, no-slop rules, channel guides for LinkedIn, email, web, articles, case studies, product copy, video scripts, with a linter), the documentation system (user guides, help centres, API references, release notes, runbooks, proposals, diagrams), the product UI kit (React 19 and Tailwind 4 parts for demo screens and docs pages) and the video system (HTML-to-MP4 compositions). Use it whenever you write, design, document or build for Softechinfra. It also includes staged pipelines for writing, documents, video, demos and design. Never use it to restyle a client's own product or brand.
---

# Softechinfra kit

Read `AGENTS.md` in this folder first: the rules that always apply and the folder map. Then open `CONTEXT.md` and load only the files it names for your task.

For staged jobs (anything public or for a client), run the matching pipeline in `workspaces/`: write, document, video, demo or design. Each stage's `CONTEXT.md` says what to read, what to do, where to stop for the person, what to check and where to write.

Before handing over any text, run `node writing/lint.mjs <file>` from this folder.
