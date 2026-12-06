# Softechinfra kit: workspaces

The staged pipelines for writing, documents, video, demos and design, stage by stage. Generated from the kit repository by tools/bundle.mjs; each section names its source file.

---

Source: workspaces/CONTEXT.md

# Workspaces

Staged pipelines for the jobs we repeat: writing, documents, video, product demos and design. Each workspace is a row of numbered stages. Each stage reads a few named files, does one job, and writes its result to its own `output/` folder, where a person can read and edit it before the next stage runs. This is the Interpretable Context Methodology (ICM); see the credit in `../README.md`.

## Pick a workspace

| You want | Workspace | Stages |
|---|---|---|
| A post, email, page, article, case study or product copy | `write/CONTEXT.md` | brief, draft, review |
| A proposal, guide, release notes, SOP, handover or any document | `document/CONTEXT.md` | outline, draft, layout, check |
| A product video, explainer or social clip | `video/CONTEXT.md` | script, spec, build, render |
| A clickable product demo for a client or an industry | `demo/CONTEXT.md` | brief, screens, build, check |
| A social image, banner, poster, slide or one-pager visual | `design/CONTEXT.md` | brief, concepts, build, check |

## How to run a stage

1. Read the workspace's `CONTEXT.md`, then the stage's `CONTEXT.md`.
2. Load only the files in the stage's **Inputs** table, only the sections named.
3. Follow the **Process**. Stop at each **Checkpoint** and wait for the person.
4. Run the **Audit**. Fix anything that fails before writing.
5. Write to the stage's `output/` as `[slug]-[artifact].md` (or the format the stage names).

The next stage reads the previous stage's `output/`. If a person edited that file, their edit wins.

## Conventions

- **Paths** in Inputs tables start from the repo root, except `output/` and `../NN-stage/output/`, which are relative to the stage folder.
- **Slugs** are lower case with hyphens: `clinic-launch-post`.
- **Outputs are working files.** They stay out of git (`.gitignore`), except each folder's `.gitkeep`.
- **Docs over outputs.** Learn how to do a stage from its references, never from an older output.
- **The kit is already set up.** There is no `setup` step: the brand, voice and rules are in the repo.

## Triggers

| Say | The agent |
|---|---|
| `status` | Lists every workspace's stages as COMPLETE (its `output/` has files besides `.gitkeep`) or PENDING, with the file names |
| `next` | Runs the first PENDING stage of the workspace you are in |
| `reset [workspace]` | Moves that workspace's outputs to an `_archive/` folder with today's date (never deletes) |

---

Source: workspaces/write/CONTEXT.md

# Write

From a request to text that is ready to send or publish: a LinkedIn post, an email, a web page, an article, a case study, product copy or an assistant's replies.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | Pins down reader, job, channel, facts and the one ask | The request | `output/[slug]-brief.md` |
| `stages/02-draft/` | Writes the text in the channel's shape | The brief, the voice, the channel file | `output/[slug]-draft.md` |
| `stages/03-review/` | Lints and audits, fixes, and gives the final text | The draft, the review checks | `output/[slug]-final.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `writing/channels/[channel].md` ("Rules", "Shape"), the facts table | Other channels, `examples.md` |
| 02 draft | The brief, `design-system/brand/voice-and-copy.md`, `writing/no-slop.md`, `writing/channels/[channel].md` | `documentation/`, `product-ui-kit/`, `video/` |
| 03 review | The draft, `writing/review.md`, `writing/mechanics.md` (as needed) | The brief's background, other channels |

## Short jobs

A one-line button label or a two-sentence reply doesn't need three stages. Write it with `writing/CONTEXT.md` and run the linter. Use this workspace when the text matters: anything public, anything to a client, anything over about 100 words.

---

Source: workspaces/write/stages/01-brief/CONTEXT.md

# Stage 01: Brief

Turn a request into a one-page brief that settles who the text is for, what it must do and which facts it may use. Nothing is drafted here.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request in the conversation, and any material they attached | Full | What they want |
| Channel rules | `writing/channels/[channel].md` | "Rules", "Shape" | Limits for this channel |
| Facts | `design-system/brand/brand-guidelines.md` | "Facts we can state" | The only numbers and claims allowed |

## Process

1. Name the channel. If it isn't one of the files in `writing/channels/`, pick the nearest and say so.
2. Write the reader as one person: role, situation, what they already know.
3. Write the job in one sentence: what the reader should know or do after reading.
4. Write the one ask, exactly as it will appear ("Book a 30-minute call: softechinfra.com/contact").
5. List the facts the text may use, copied word for word from the facts table or from the person's material, each with its source. List the facts it needs but doesn't have.
6. Note the channel's limits that apply: length, format, hashtags, images, what is not allowed right now.
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 5 | The facts list, with any missing facts marked `[NEEDED: …]` | Supplies the missing facts, or agrees to write without them |

## Audit

| Check | Pass condition |
|---|---|
| One reader | The reader is one person, not "businesses" or "everyone" |
| One job | The job is one sentence with one verb |
| Facts sourced | Every fact has a source; nothing from memory |
| Channel rules | The limits of the channel are listed (for example: no client stories on LinkedIn) |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | Headings: Channel, Reader, Job, Ask, Facts (with sources), Missing, Limits |

---

Source: workspaces/write/stages/02-draft/CONTEXT.md

# Stage 02: Draft

Write the text from the brief, in the channel's shape and our voice.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | What to write |
| Voice | `design-system/brand/voice-and-copy.md` | "The rules", "Calls to action", "Words", "Formatting" | How we sound |
| No slop | `writing/no-slop.md` | Full file | What to avoid, and what to write instead |
| Channel | `writing/channels/[channel].md` | Full file | Shape, length and template |

## Process

1. Read the brief. Write the first line (or subject, or headline) first: the whole point on its own.
2. Write the rest in the channel's shape, using only the facts in the brief.
3. Where a fact is missing, leave a visible gap: `[NEEDED: number of …, source]`. Never fill it.
4. Cut: read each sentence and delete it if the text works without it.
5. Read it out loud and fix every shape listed in `writing/no-slop.md` ("Shapes to avoid").
6. If the channel allows options (subject lines, first lines), write two and mark your pick.
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 1 | The first line, and one alternative | Which direction to write |

## Audit

| Check | Pass condition |
|---|---|
| First line | Carries the point alone |
| Facts | Only facts from the brief; gaps are marked, not filled |
| Shape | Follows the channel's shape and length |
| Slop | None of the words, openers or shapes in `writing/no-slop.md` |
| One ask | One call to action, as written in the brief |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Draft | `output/[slug]-draft.md` | The text ready to paste, then a line `---`, then any open gaps and the alternatives |

---

Source: workspaces/write/stages/03-review/CONTEXT.md

# Stage 03: Review

Check the draft against every rule, fix what fails, and hand over final text with a short record of what changed.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-draft/output/` | The most recent draft (full) | The text to check |
| Brief | `../01-brief/output/` | "Facts", "Ask", "Limits" | What the text promised to do |
| Review | `writing/review.md` | Full file | The checks |
| Mechanics | `writing/mechanics.md` | Only the sections the text needs (numbers, money, dates) | House style |

## Process

1. Copy the draft's text (above its `---` line) to `output/[slug]-final.md`.
2. Run `node writing/lint.mjs output/[slug]-final.md` from the repo root, with `--public` if the channel is public (website, LinkedIn, articles, a public assistant). Fix every error.
3. Go through every check in `writing/review.md`. Fix what fails.
4. Compare every number and name with the brief's facts, character by character.
5. If gaps remain (`[NEEDED: …]`), keep them visible and list them at the top.
6. Run the linter again. Then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 6 | The final text, the linter's result, and the changes in one line each | Approves, or sends it back to stage 02 with a note |

## Audit

| Check | Pass condition |
|---|---|
| Linter | 0 errors |
| Review checks | Every check in `writing/review.md` passes |
| Facts | Every number and name matches its source exactly |
| Gaps | None, or listed at the top for the person |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Final text | `output/[slug]-final.md` | The text ready to paste; after a `---`, the linter result and a list of changes |

---

Source: workspaces/document/CONTEXT.md

# Document

From a request to a finished document: a proposal, user guide, release notes, runbook or SOP, handover pack, technical design, case study, status report or README. Output as an A4 PDF, web docs or Markdown.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-outline/` | Picks the type and format, gathers facts, outlines every section | The request, `documentation/doc-types.md` | `output/[slug]-outline.md` |
| `stages/02-draft/` | Writes every section from the template | The outline, the template, the voice | `output/[slug]-draft.md` |
| `stages/03-layout/` | Lays it out as A4 HTML and PDF, web docs or repo Markdown | The draft, the format guide | `output/[slug].html` + `.pdf`, or `.md` |
| `stages/04-check/` | Looks at every page and checks every fact | The layout output, the review checks | `output/[slug]-check.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 outline | `documentation/doc-types.md`, `documentation/templates/[type].md`, the facts table | `writing/channels/`, `product-ui-kit/` |
| 02 draft | The outline, `documentation/templates/[type].md`, `documentation/principles.md` ("Rules for every page"), `writing/no-slop.md`, `design-system/brand/voice-and-copy.md` ("The rules") | `design-system/documents/`, `product-ui-kit/` |
| 03 layout | The draft, and for A4 `design-system/documents/README.md`; for web `documentation/formats.md` ("Web docs") and `product-ui-kit/docs/parts.md`; for repos `documentation/formats.md` ("Markdown in a repository") | `writing/` |
| 04 check | The layout output, the outline's facts, `writing/review.md` | Templates |

## Prices, names and legal details

Proposals and quotes state currency, tax and validity (`writing/mechanics.md`, "Money"). Names and titles print only as their owners write them. Ask before printing the company's registered name, address or tax numbers.

---

Source: workspaces/document/stages/01-outline/CONTEXT.md

# Stage 01: Outline

Decide what the document is, gather its facts, and outline every section before any prose is written.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request and any attached material (notes, emails, scope, screenshots) | Full | The content |
| Types | `documentation/doc-types.md` | The table, "Choosing a format" | Type, reader and format |
| Template | `documentation/templates/[type].md` | Full file | The sections this type has |
| Facts | `design-system/brand/brand-guidelines.md` | "Facts we can state" | Company facts allowed |

## Process

1. Name the document type and its format (A4 PDF, web docs, repo Markdown). If unsure, follow "Choosing a format".
2. Name the reader and what they must be able to do or decide after reading.
3. Copy the template's headings. Under each, write in note form what goes there, from the person's material.
4. List every fact the document will state (numbers, names, dates, prices) with its source. Mark gaps `[NEEDED: …]`.
5. List the figures it needs (screens, diagrams, tables) and where each comes from.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The outline and the facts list with gaps | Fills the gaps, cuts or adds sections |

## Audit

| Check | Pass condition |
|---|---|
| Type and format | Named, and they match `documentation/doc-types.md` |
| Reader and job | One reader, one outcome |
| Every section | Has notes from real material, or is marked for removal |
| Facts | Every fact has a source; no gap is filled by guessing |
| Prices | If any: currency, tax and validity are in the facts list |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Outline | `output/[slug]-outline.md` | Type, Format, Reader, Job; the section headings with notes; Facts (with sources); Figures; Gaps |

---

Source: workspaces/document/stages/02-draft/CONTEXT.md

# Stage 02: Draft

Write the whole document in Markdown, section by section, from the outline.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-outline/output/` | The most recent outline (full) | What to write |
| Template | `documentation/templates/[type].md` | Full file | Structure and the guidance comments |
| Principles | `documentation/principles.md` | "Rules for every page", "Screens and figures" | What makes it useful |
| Voice | `design-system/brand/voice-and-copy.md` | "The rules" | How we sound |
| No slop | `writing/no-slop.md` | Full file | What to avoid |
| Mechanics | `writing/mechanics.md` | "Numbers", "Money", "Dates and times" | House style for figures |

## Process

1. Write the first section that carries the point (the summary, "What you told us", the highlights) first.
2. Write the remaining sections in the template's order. Steps are numbered, one action each, each ending with what the reader sees.
3. Put figures in as placeholders with a caption and a source: `![Alt text](figure-01.png)` and *Figure 1. Caption. Sample data.*
4. Keep every `[NEEDED: …]` gap visible.
5. Delete template comments and any section the outline marked for removal.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 1 | The first section | Whether the direction is right before the rest is written |

## Audit

| Check | Pass condition |
|---|---|
| Sections | Every section from the outline is written or deliberately removed |
| Facts | Only facts from the outline; gaps visible |
| Steps | Numbered, one action each, with the result |
| Slop | `node writing/lint.mjs output/[slug]-draft.md` shows 0 errors |
| Headings | Say what each section tells you, in sentence case |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Draft | `output/[slug]-draft.md` | The full document in Markdown, with figure placeholders |

---

Source: workspaces/document/stages/03-layout/CONTEXT.md

# Stage 03: Layout

Put the draft into its format: an A4 PDF from the brand's templates, web docs pages with the kit's documentation parts, or clean Markdown for a repository.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-draft/output/` | The most recent draft (full) | The content |
| A4 | `design-system/documents/README.md` | "Fastest path", "Page and type", "Building blocks" | Templates, classes and the PDF command |
| Web docs | `documentation/formats.md` and `product-ui-kit/docs/parts.md` | "Web docs"; the docs parts | Parts and props |
| Repo Markdown | `documentation/formats.md` | "Markdown in a repository" | Callouts, diagrams, links |
| Diagrams | `documentation/diagrams.md` | "Rules", "The brand theme" | If the draft has diagrams |

## Process

**A4 PDF**
1. Copy the matching template from `design-system/documents/templates/` (letter, proposal, guide, release-notes or sop) to `output/[slug].html`. The built templates embed their fonts and logo, so they work from any folder.
2. Edit only between `` and ``, plus the cover and the `@page` label. Use the classes in "Building blocks".
3. Make the PDF: `sh design-system/documents/pdf.sh output/[slug].html output/[slug].pdf`.

**Web docs**
1. Build the pages in the product's own app with the documentation parts from `product-ui-kit/kit/docs/`. Copy the nearest page from `product-ui-kit/samples/docs/`.
2. Save a list of the pages and their routes, and screenshots at 1440 and 390 px, to `output/`.

**Repo Markdown**
1. Save `output/[slug].md` with GitHub alerts for callouts and Mermaid with the brand theme for diagrams.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| Last | The PDF (or screenshots) | Approves the layout or asks for changes |

## Audit

| Check | Pass condition |
|---|---|
| Brackets | No `[` placeholder remains (search the output) |
| Page breaks | No heading at the foot of a page, no table split across a page without its header |
| Type | Host Grotesk, no bold 700, no italics for emphasis |
| Colour | Evergreen the only accent (A4); the product's accent with fixed status colours (web) |
| Figures | Every figure has a caption, alt text and a Sample tag when the data is made up |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| A4 | `output/[slug].html`, `output/[slug].pdf` | Self-contained HTML and its PDF |
| Web | `output/[slug]-pages.md` and screenshots | Routes and captures |
| Repo | `output/[slug].md` | GitHub-flavoured Markdown |

---

Source: workspaces/document/stages/04-check/CONTEXT.md

# Stage 04: Check

Look at every page of the finished document and check every fact, before it is sent or published.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-layout/output/` | The PDF, pages or Markdown (full) | What to check |
| Facts | `../01-outline/output/` | "Facts" | What each number must say |
| Review | `writing/review.md` | Full file | The writing checks |
| Principles | `documentation/principles.md` | "Rules for every page", "Accessibility" | The documentation checks |

## Process

1. Open the output and look at every page (render PDF pages to images if you can't view the PDF directly).
2. Run `node writing/lint.mjs` on the HTML or Markdown. Fix errors in the stage 03 output, not here.
3. Check every number, name, date and price against the outline's facts, one by one.
4. Search for `[`, `TODO`, `lorem` and `NEEDED`: none may remain unless the person accepted the gap.
5. Check the pages against the audit below.
6. Write the check record. If anything failed, say what and send the work back to stage 03.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 6 | The check record and the file | Sends it, or sends it back |

## Audit

| Check | Pass condition |
|---|---|
| Every page seen | The record lists each page and what was checked on it |
| Linter | 0 errors |
| Facts | Every fact matches its source exactly |
| Placeholders | None remain |
| Version and date | The document shows its date (and product version, for docs) |
| Owner | Docs show an owner and review date |
| Accessibility | Headings in order, figures with alt text, links that say where they go |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail and a note; the final file path |

---

Source: workspaces/video/CONTEXT.md

# Video

From an idea to a finished MP4 in the brand: a product clip, an explainer, a social video or a title sequence. Built as an HTML composition and rendered frame by frame with `video/render.mjs`.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-script/` | The one thing, the viewer, the length, and the script table | The request, the video script guide | `output/[slug]-script.md` |
| `stages/02-spec/` | Beat by beat: what is seen, when, and which moments must land | The script, motion for video | `output/[slug]-spec.md` |
| `stages/03-build/` | The composition, from the nearest template | The spec, the video README, the template | `output/[slug].html` |
| `stages/04-render/` | Renders each size, checks a contact sheet, makes poster and preview | The composition | `output/[slug]-[size].mp4` and checks |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 script | `writing/channels/video-script.md`, `writing/no-slop.md`, the facts table | `video/` code, `motion-for-video.md` |
| 02 spec | The script, `video/motion-for-video.md` | `video/render.mjs`, `video/compositions/` |
| 03 build | The spec, `video/README.md` ("Making a new composition", "Templates"), `video/compositions/brand.css`, the nearest composition | `writing/`, the script's background |
| 04 render | The composition, `video/README.md` ("Render options", "Platform sizes"), `video/motion-for-video.md` ("Before you export") | The spec's reasoning |

## Short jobs

New words on an existing template (a title card, a lower third, an end card, a caption) don't need four stages: copy the template's JSON from `video/params/`, change the words, and render it (`video/README.md`, "Templates").

## Rules that never bend

- Sound off first: the on-screen words tell the whole story.
- Demo screens keep their Sample labels. No invented numbers, clients, quotes or results.
- No voice that pretends to be a person, no stock footage, no music without a licence on file.

---

Source: workspaces/video/stages/01-script/CONTEXT.md

# Stage 01: Script

Decide the one thing the video says, for whom and where, and write the script table: time, words on screen, visual, and voice if there is one.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request and any material (product, screens, notes) | Full | The content |
| Script guide | `writing/channels/video-script.md` | Full file | Shape, timing, words on screen, template |
| No slop | `writing/no-slop.md` | "Words and phrases", "Openers and closers", "Punctuation and formatting" | What the words must avoid |
| Facts | `design-system/brand/brand-guidelines.md` | "Facts we can state" | The only numbers allowed |

## Process

1. Write the one thing a viewer should remember, in one sentence.
2. Name the viewer and where they watch (feed with sound off, a proposal, a sales call), and the length (15, 30 to 45, or 60 to 90 s).
3. Pick the formats: 16:9, 9:16, 1:1 or 4:5. One script may serve several.
4. Write the script table from the guide's template. Hook in the first 3 s; one idea per beat; the close is the logo, the ask and the URL.
5. Read only the "On screen" column. If it doesn't tell the story alone, rewrite it.
6. Lint the words: `node writing/lint.mjs output/[slug]-script.md --public`.
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 1 | The one thing, the viewer and the length | Approves the direction before the script is written |
| 5 | The script table | Approves the words |

## Audit

| Check | Pass condition |
|---|---|
| One thing | One sentence; every beat serves it |
| Sound off | The "On screen" column tells the story alone |
| Words | Up to 7 words a line, two lines at most; lint shows 0 errors |
| Timing | Each line on screen at least 1.5 s plus 0.3 s per word |
| Facts | Only from the facts table; demo data labelled Sample |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Script | `output/[slug]-script.md` | Header (title, length, formats, sound, the one thing), then the script table |

---

Source: workspaces/video/stages/02-spec/CONTEXT.md

# Stage 02: Spec

Turn the script into a spec: what is seen in each beat, when, and the few moments that must land. A spec says what and when, never how: no code, no frame numbers, no CSS.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-script/output/` | The most recent script (full) | What to show |
| Motion | `video/motion-for-video.md` | "Principles", "Timing", "Transitions", "Screens", "Colour", "Safe areas" | The brand's motion rules |

## Process

1. Break the script into beats: one idea each, with approximate start and length.
2. For each beat, write what a muted viewer sees: the main visual, the words, what moves and what stays still.
3. Name the two or three key moments that must land (the accent switch, the logo turn) and why each matters.
4. Write the colour flow: the dominant ground per beat (cream, white or ink), so light and dark alternate with purpose.
5. List the assets each beat needs (screens, document pages, logo files) and where each comes from. Real screens come from `product-ui-kit/assets/screens/` or a capture of the product.
6. For each format beyond the first, note what changes in layout (stacked instead of side by side, larger type).
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The beat map and key moments | Approves the flow before anything is built |

## Audit

| Check | Pass condition |
|---|---|
| One idea per beat | No beat explains two things |
| Mute test | The visuals and words carry the story without sound |
| Key moments | Two or three, each with a reason |
| Contract purity | No code, frame numbers, CSS or component names |
| Assets | Every asset named, with its source, and real (no stock) |
| Honesty | Demo screens show their Sample labels |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Spec | `output/[slug]-spec.md` | Beat map table (beat, time, visual, words, motion, ground), key moments, assets, per-format notes |

---

Source: workspaces/video/stages/03-build/CONTEXT.md

# Stage 03: Build

Build the composition: one HTML page whose CSS animations play the spec, sized for each format.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-spec/output/` | The most recent spec (full) | What to build |
| Video guide | `video/README.md` | "Making a new composition", "Templates", "Render options" | The composition contract and the tools |
| Shared styles | `video/compositions/brand.css`, `video/compositions/kit.js` | Full files | Tokens, fonts, easings, helpers |
| Nearest composition | `video/compositions/[kit-film, title-card, lower-third, end-card or caption].html` | Full file | The pattern to start from |
| Motion | `video/motion-for-video.md` | "Easing", "Distance and scale", "Type at 1080p" | Values to use |

## Process

1. Copy the nearest composition into this stage's output, which fixes its relative paths:
   `node tools/copy-template.mjs video/compositions/[name].html workspaces/video/stages/03-build/output/[slug].html`
   If the composition builds image paths in its script (as `kit-film.html` does with `S` and `D`), point those to `../../../../../video/assets/`.
2. Build the beats from the spec in order, with the brand easings and durations from `brand.css`. Animate only opacity and transform.
3. Set the composition's duration and make the layout adapt to each format the spec names.
4. Watch it play: `node video/render.mjs workspaces/video/stages/03-build/output/[slug].html --preview` and open the printed URL.
5. Fix timing until every line can be read and every key moment lands. Then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The preview URL, or a short draft render | Approves the motion before the final render |

## Audit

| Check | Pass condition |
|---|---|
| Spec | Every beat and key moment from the spec is there |
| Brand | Evergreen the only accent, Host Grotesk, the official logo files; no glows, gradients, particles or swooshes |
| Motion | Brand easings, small distances, nothing waits to become readable for long |
| Type | Sizes at least those in "Type at 1080p"; nothing inside the safe-area margins |
| Honesty | Sample labels visible on demo screens |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Composition | `output/[slug].html` | One HTML page following the composition contract |

---

Source: workspaces/video/stages/04-render/CONTEXT.md

# Stage 04: Render

Render every format, check each one frame by frame, and make the poster and preview.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | The composition | What to render |
| Spec | `../02-spec/output/` | "Key moments", formats | What to check |
| Video guide | `video/README.md` | "Render options", "Platform sizes" | Commands and sizes |
| Checks | `video/motion-for-video.md` | "Before you export", "Accessibility" | The checklist |

## Process

1. For each format, render from the repo root (needs Chrome, ffmpeg and `npm install` in `video/`):
   `node video/render.mjs workspaces/video/stages/03-build/output/[slug].html --size [16x9] --out workspaces/video/stages/04-render/output/[slug]-[16x9].mp4 --poster`
2. Make a contact sheet of each render and look at every frame:
   `node video/tools/contact-sheet.mjs workspaces/video/stages/04-render/output/[slug]-[16x9].mp4 2`
3. Check each render against the audit. If anything fails, fix the composition in stage 03 and render again.
4. If the video is for a README or a page, add `--gif --reuse` to make a looping preview from the render.
5. Write captions (.srt or .vtt) if there is a voice.
6. Write the record and save.

## Audit

| Check | Pass condition |
|---|---|
| Size and length | `ffprobe` shows the right pixel size, frame rate and duration |
| Legibility | On the contact sheet, every line is readable at phone size and on screen long enough |
| Safe areas | No words or logo inside the platform's crop or UI zones |
| Key moments | Each one lands, at the time the spec says |
| Honesty | Sample labels visible on every demo screen |
| Ending | The logo, the ask and the URL hold for at least 3 s |
| File | H.264 MP4 under the platform's size limit |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Videos | `output/[slug]-[size].mp4` | One per format |
| Poster and preview | `output/[slug]-[size].png`, `.gif` | As needed |
| Check record | `output/[slug]-check.md` | Each check, the contact sheet paths, the final files |

---

Source: workspaces/demo/CONTEXT.md

# Demo

From a client or an industry to a clickable product demo built with the product UI kit: a few real-feeling screens, honest about what is sample data, ready to show on a call or leave with the client.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | Who the demo is for, the jobs it must show, the accent and the honesty plan | The request, the kit README | `output/[slug]-brief.md` |
| `stages/02-screens/` | The screen list, each screen's job, its data and its tour step | The brief, the samples | `output/[slug]-screens.md` |
| `stages/03-build/` | Builds the demo in its own folder from the kit | The screens plan, the kit | The demo app (its own folder) and `output/[slug]-build.md` |
| `stages/04-check/` | Checks it at 390, 768 and 1440 px, keyboard only, and for honesty | The running demo | `output/[slug]-check.md` and screenshots |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `product-ui-kit/README.md` ("Brand or kit", "Honest demos"), the facts table | `product-ui-kit/kit/` source, `writing/channels/` except `product-ui.md` |
| 02 screens | The brief, `product-ui-kit/README.md` (the parts table), the nearest sample in `product-ui-kit/samples/` | `documentation/`, `video/` |
| 03 build | The screens plan, `product-ui-kit/docs/parts.md`, the nearest sample's source, `writing/channels/product-ui.md` | `design-system/` beyond the logo |
| 04 check | The running demo, the brief's honesty plan | Templates |

## Rules that never bend

- Every made-up figure, name and record carries a **Sample** label; simulated actions say **Demo mode**; real client data shows **Their data** with its source.
- No invented proof: no fake reviews, ratings, testimonials, client logos or "people viewing" counters.
- The client's name, colours and data live in the demo's own folder, never in this kit.
- The client's own product or brand is never restyled with ours: the accent setting is for demos we make.

---

Source: workspaces/demo/stages/01-brief/CONTEXT.md

# Stage 01: Brief

Settle who the demo is for, which jobs it must show, how it will be shown, and how it stays honest.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request, and anything about the client (their site, their process, their colour) | Full | The content |
| Kit | `product-ui-kit/README.md` | The opening sections and the honest-demo rules | What the kit does and its rules |
| Facts | `design-system/brand/brand-guidelines.md` | "Facts we can state" | What we may say about ourselves in the demo bar or tour |

## Process

1. Name the audience: the client (by name, as they write it) or an industry ("a sample clinic").
2. Name two or three **jobs** the demo must show, as the user's verbs ("book a visit", "resolve a late delivery").
3. Name who presents it: our team on a call (presenter tools on), or the client alone (`internal={false}`).
4. Pick the accent: Evergreen, or the client's colour if they have one. Note its contrast result from Demo controls.
5. Write the honesty plan: what is Sample, what is Demo mode, what (if anything) is Their data, with its source.
6. List what the demo must not show (prices, other clients, anything not yet built).
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 2 | The audience and the jobs | Confirms the jobs before screens are planned |

## Audit

| Check | Pass condition |
|---|---|
| Jobs | Two or three, each a user's verb, each something the product does |
| Accent | Named, with its contrast checked |
| Honesty plan | Every kind of data on screen is classed Sample, Demo mode or Their data |
| Client data | Stays in the demo's folder; nothing of theirs is added to the kit |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | Audience, Jobs, Presenter, Accent, Honesty plan, Not shown |

---

Source: workspaces/demo/stages/02-screens/CONTEXT.md

# Stage 02: Screens

Plan every screen: its job, its parts, its data and the tour step that shows it. A spec, not code.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | Audience, jobs, honesty plan |
| Kit | `product-ui-kit/README.md` | The parts table | What each screen can be made of |
| Nearest sample | `product-ui-kit/samples/[clinic, logistics, school or docs]/` | The sample's main screen file and `data.ts` | A proven pattern to start from |
| Product words | `writing/channels/product-ui.md` | "Patterns" | Labels, empty states, errors |

## Process

1. Pick the nearest sample: clinic (desktop, forms and sheets), logistics (dense table, filters, drawer), school (phone first, bottom tabs), docs (help centre).
2. List the screens, at most five for a first demo. For each: its job, the parts it uses, its one primary action.
3. For each screen, describe its data: how many rows, which fields, realistic but clearly made up, every figure consistent across screens (a total on one screen matches the list on another).
4. Write the guided tour: one step per job, with the target and two short sentences.
5. Write the words: titles, buttons, empty states, errors, toasts.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 2 | The screen list with jobs | Adds, cuts or reorders screens |

## Audit

| Check | Pass condition |
|---|---|
| One job per screen | Each screen has one job and one primary action |
| Data | Consistent across screens; made-up names can't be mistaken for real people |
| Honesty | Every made-up figure is marked Sample in the plan |
| Words | Buttons say what they do; every empty state and error has a next step |
| Phone | Each screen says how it works at 390 px |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Screens plan | `output/[slug]-screens.md` | Per screen: job, parts, primary action, data, words, phone notes; then the tour |

---

Source: workspaces/demo/stages/03-build/CONTEXT.md

# Stage 03: Build

Build the demo in its own folder from the product UI kit, following the screens plan.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-screens/output/` | The most recent screens plan (full) | What to build |
| Parts | `product-ui-kit/docs/parts.md` | The parts the plan names | Props |
| Nearest sample | `product-ui-kit/samples/[name]/` | Full source | The pattern to copy |
| Kit setup | `product-ui-kit/README.md` | The five steps | How to start a demo |

## Process

1. Create the demo's own folder **outside this repo** (for example `../[client]-demo/`). Copy in `product-ui-kit/` as the README's five steps describe. Never build a client demo inside the kit.
2. Wrap the app in `DemoFrame` with the product name, the client as you'd say it, the accent and the tours.
3. Build each screen from the plan, starting from the nearest sample's code. Data goes in one `data.ts`.
4. Put `SampleTag`, `DemoTag` and `TheirDataTag` where the honesty plan says. Simulated actions use `toast(…, { demo: true })`.
5. Run the dev server and click through every job yourself.
6. Write the build note and save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The first screen running, with a screenshot | Whether the look and density are right before the rest |

## Audit

| Check | Pass condition |
|---|---|
| Builds | `npm run build` and `npm run typecheck` pass |
| Honesty | Every made-up figure, name and record shows Sample; simulated actions say Demo mode |
| No invented proof | No reviews, ratings, testimonials or client logos that aren't real and approved |
| Client data | Only in the demo's folder |
| One primary action | Per screen |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| The demo | Its own folder, outside this repo | A Next.js app built from the kit |
| Build note | `output/[slug]-build.md` | Folder path, how to run it, the screens and their routes, open issues |

---

Source: workspaces/demo/stages/04-check/CONTEXT.md

# Stage 04: Check

Check the running demo the way the client will meet it: on a phone, a tablet and a laptop, with the keyboard, and with an eye for anything that looks like a claim.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | The build note | Where the demo is and how to run it |
| Brief | `../01-brief/output/` | "Honesty plan", "Not shown" | What must and mustn't appear |
| Kit | `product-ui-kit/README.md` | The check step and the taste rules | The kit's own bar |

## Process

1. Run the demo. Open every route at 390, 768 and 1440 px wide.
2. At each width: no sideways scroll, nothing clipped or overlapping, no console errors, tap targets at least 44 px on phones.
3. Walk every job with the keyboard only (Tab, Enter, Escape). Focus is always visible.
4. Run the guided tour start to finish. Reset the demo and check it resets fully.
5. Read every screen for honesty: every made-up thing labelled, nothing in "Not shown" visible, no invented proof.
6. Switch the accent in Demo controls and check the contrast warning is clear.
7. Save screenshots of each screen at 390 and 1440 px, and write the record.

## Audit

| Check | Pass condition |
|---|---|
| Widths | All routes clean at 390, 768 and 1440 px |
| Console | No errors |
| Keyboard | Every job can be done without a mouse |
| Tour and reset | The tour completes; reset clears all demo state |
| Honesty | Every made-up figure labelled; nothing from "Not shown" |
| Accent | Text on the accent passes 4.5:1, or the warning is shown and accepted |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail and a note |
| Screenshots | `output/[slug]-[screen]-[width].png` | One per screen at 390 and 1440 px |

---

Source: workspaces/design/CONTEXT.md

# Design

From a request to a finished visual under the Softechinfra name: a social image or carousel, a share image, a banner or cover, a poster, a slide, or the visual for a one-pager. Built as HTML from the brand's templates and rendered to PNG or PDF.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | The one idea, the format and size, the words and the facts | The request, the brand | `output/[slug]-brief.md` |
| `stages/02-concepts/` | At most two concepts, described and roughly built | The brief, the brand, the nearest template | `output/[slug]-concepts.md` and rough PNGs |
| `stages/03-build/` | Builds the chosen concept from a template and renders it | The concept, the template | `output/[slug].html` and `.png` (or `.pdf`) |
| `stages/04-check/` | Checks it at real size and in place | The render | `output/[slug]-check.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `design-system/brand/brand-guidelines.md` ("The look in one paragraph", "Do and don't", "Facts we can state"), `design-system/templates/README.md` | `product-ui-kit/`, `documentation/` |
| 02 concepts | The brief, `design-system/color/color.md`, `design-system/typography/typography.md`, `design-system/layout/layout.md`, `design-system/icons-and-imagery/icons-and-imagery.md` | `writing/channels/` other than the brief's channel |
| 03 build | The concept, the template file, `design-system/logo/README.md` ("Which file", the rules) | Other concepts |
| 04 check | The render, the brief | Templates |

## Tools

- `node tools/copy-template.mjs <template.html> <new.html>` copies a template anywhere and fixes its relative paths to the logo and fonts.
- `sh tools/still.sh <in.html> <out.png> <width> <height>` renders a PNG at 2× with Chrome.
- `sh design-system/documents/pdf.sh <in.html> <out.pdf>` for a PDF (carousels, one-pagers).

---

Source: workspaces/design/stages/01-brief/CONTEXT.md

# Stage 01: Brief

Settle the one idea, where the visual will be seen, its exact size and every word on it.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request and any material | Full | The content |
| Brand | `design-system/brand/brand-guidelines.md` | "The look in one paragraph", "Do and don't", "Facts we can state" | The look and the facts |
| Templates | `design-system/templates/README.md` | The table | Sizes and existing sources |
| Channel | `writing/channels/[channel].md` | "Images and video" or the matching section | Platform rules |

## Process

1. Name where it will be seen (LinkedIn feed, a link preview, a slide, print) and the exact size in pixels or millimetres.
2. Write the one idea in a sentence. A visual carries one idea.
3. Write every word that goes on it: a headline of up to about 8 words, at most one supporting line, the URL or ask. Lint them: `node writing/lint.mjs` on the brief.
4. List any facts or numbers, each from the facts table.
5. Name the nearest template in `design-system/templates/`, or "new" if none fits.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The idea and the words | Approves the words before any design |

## Audit

| Check | Pass condition |
|---|---|
| One idea | One sentence, one visual |
| Size | Exact, from the platform's current specification |
| Words | Lint passes; headline up to about 8 words |
| Facts | From the facts table only |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | Where seen, Size, Idea, Words, Facts, Template |

---

Source: workspaces/design/stages/02-concepts/CONTEXT.md

# Stage 02: Concepts

Propose at most two concepts for the brief, each built roughly enough to judge at real size. Craft over volume.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | Idea, size, words |
| Colour | `design-system/color/color.md` | "Roles", "Rules" | Evergreen, cream, ink |
| Type | `design-system/typography/typography.md` | The scale and rules | Host Grotesk sizes and weights |
| Layout | `design-system/layout/layout.md` | Grid, spacing, radius | Structure |
| Imagery | `design-system/icons-and-imagery/icons-and-imagery.md` | Full file | What a visual may show |
| Template | `design-system/templates/[nearest].html` | Full file | The starting point |

## Process

1. Write each concept as three lines: the layout, the visual (a real screen, the logo, type alone, a diagram, a number), and why it carries the idea.
2. Build each roughly from the nearest template (`node tools/copy-template.mjs …`) and render it (`sh tools/still.sh …`).
3. Look at both at real size and at phone-feed size (about 400 px wide).
4. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | Both concepts, side by side, with the three lines each | Picks one, or asks for a change |

## Audit

| Check | Pass condition |
|---|---|
| Two at most | No third concept held back as a spare |
| Brand | One accent (Evergreen), Host Grotesk 500/400, no gradient washes, glows, glossy 3D or stock photos |
| Logo | The official file, never retyped, never inside a badge or disc |
| Legible | The headline reads at about 400 px wide |
| Real visual | The visual is real (screen, logo, type, data), not decoration |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Concepts | `output/[slug]-concepts.md` | The two concepts, three lines each, with their PNG paths |
| Roughs | `output/[slug]-concept-a.png`, `-b.png` | Rough renders |

---

Source: workspaces/design/stages/03-build/CONTEXT.md

# Stage 03: Build

Build the chosen concept properly and render the final file.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-concepts/output/` | The chosen concept and its rough HTML | What to build |
| Logo | `design-system/logo/README.md` | "Which file" and the rules | The right logo file |
| Brief | `../01-brief/output/` | "Size", "Words" | Exact size and copy |

## Process

1. Start from the chosen rough HTML. Set the exact size from the brief.
2. Put in the final words from the brief, exactly.
3. Place the logo file named in "Which file", with clear space at least the mark's width.
4. Align everything to the layout grid; check spacing against `design-system/layout/layout.md`.
5. Render: `sh tools/still.sh output/[slug].html output/[slug].png [width] [height]` (2× density), or `pdf.sh` for a PDF.
6. Run the audit, then save.

## Audit

| Check | Pass condition |
|---|---|
| Size | The PNG is exactly 2× the brief's size |
| Words | Match the brief character for character; lint passes |
| Logo | Official file, right colourway for the background, clear space kept |
| Colour | One accent; mint only on dark backgrounds |
| Type | Host Grotesk 500 for headings, 400 for text; never 700 |
| Edges | Nothing important within the platform's crop zone (profile pictures, rounded corners) |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Source | `output/[slug].html` | Self-contained HTML |
| Render | `output/[slug].png` or `.pdf` | 2× PNG, or PDF |

---

Source: workspaces/design/stages/04-check/CONTEXT.md

# Stage 04: Check

Check the render the way people will meet it: at real size, at feed size, and in place.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | The render | What to check |
| Brief | `../01-brief/output/` | Full | What it promised |

## Process

1. Look at the render at 100% and at about 400 px wide (a phone feed).
2. Where the platform crops or overlays (a LinkedIn cover under the Page logo, a profile picture's circle, a link preview's rounded corners), check nothing important is hidden.
3. Read every word against the brief.
4. Check the file: format, pixel size, file size under the platform's limit.
5. Write the alt text: what the image shows, in one sentence.
6. Write the record and save.

## Audit

| Check | Pass condition |
|---|---|
| Feed size | Headline readable at about 400 px wide |
| Crops | Nothing important under a crop or overlay |
| Words | Exactly as in the brief |
| File | Right format, size and file size for the platform |
| Alt text | Written, one sentence |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail, the alt text, the final file path |
