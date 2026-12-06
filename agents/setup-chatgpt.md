# ChatGPT

Set up a custom GPT (or a ChatGPT Project) that writes, designs and documents in the Softechinfra brand.

## A custom GPT (best for a team)

1. In ChatGPT, open **Explore GPTs**, then **Create**, then the **Configure** tab.
2. **Name:** Softechinfra kit. **Description:** Writes, designs and documents in the Softechinfra brand.
3. **Instructions:** paste everything below the line in `instructions.md`.
4. **Knowledge:** upload every file in `bundle/` (six Markdown files), plus these from the repo:
   - `design-system/logo/png/softechinfra-logo-512.png` and `softechinfra-logo-on-dark-512.png`
   - `design-system/logo/svg/softechinfra-logo.svg` and `softechinfra-mark.svg`
   - `design-system/tokens/tokens.json`
5. **Capabilities:** turn on Code Interpreter (so it can write HTML files and check text); leave web search on only if you want it to research, and remind it the kit wins over the web.
6. **Conversation starters:**
   - Write a LinkedIn post about how we start projects
   - Turn these notes into release notes
   - Draft a proposal from this brief
   - Review this draft against the No slop guide
7. Save it, shared with your workspace or by link. Not public: it carries the brand's internal rules.

## A ChatGPT Project (best for one person)

Create a project, open **Project settings**, paste `instructions.md` into **Instructions**, and add the same files under **Files**.

## Using it well

- Start with the job and the reader: "Write a LinkedIn post for operations heads at insurance companies about why we start with a short sprint."
- Paste your source material (notes, emails, scope) rather than describing it.
- Ask for the brief first on anything that matters, and check its facts list.
- For copy-paste prompts for common jobs, see `recipes.md`.

## What it can't do here

- **Render PDFs or PNGs with the brand fonts.** It can write the HTML; run `sh design-system/documents/pdf.sh` or `sh tools/still.sh` on your machine.
- **Render video.** It can write the script and the spec; render with `video/render.mjs`.
- **Know about changes** to the kit after you uploaded it. When the repo changes, rebuild the bundle (`node tools/bundle.mjs`) and re-upload.

## Keeping it in sync

The files in `bundle/` are generated from the repo by `node tools/bundle.mjs`. Never edit them by hand: edit the source file the bundle names, rebuild, re-upload.
