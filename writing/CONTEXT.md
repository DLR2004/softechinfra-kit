# Writing

The text design system: how Softechinfra writes anything, from a button label to a proposal. Load the smallest set of files the task needs, and only the sections named.

## Always load

| File | Section | Why |
|---|---|---|
| `../design-system/brand/voice-and-copy.md` | "The rules", "Calls to action", "Words" | The voice: the canonical rules |
| `no-slop.md` | Full file | What machine-made writing looks like, and what to write instead |

## Then load by task

| Writing | File | Section |
|---|---|---|
| A web page or landing page | `channels/website.md` | Full file |
| A LinkedIn post | `channels/linkedin.md` | Full file |
| An email | `channels/email.md` | Full file |
| An article or blog post | `channels/article.md` | Full file |
| A case study | `channels/case-study.md` | Full file |
| Words inside a product (buttons, errors, empty states) | `channels/product-ui.md` | Full file |
| A video script or on-screen words | `channels/video-script.md` | Full file |
| An AI assistant's replies | `channels/assistant.md` | Full file |
| A proposal, guide, release notes, SOP or any document | `../documentation/CONTEXT.md` | Routing |
| Spelling, numbers, money, dates | `mechanics.md` | The section you need |
| Facts about the company | `../design-system/brand/brand-guidelines.md` | "Facts we can state" |

## Calibrate

`examples.md` has before-and-after pairs. Read them to tune your ear, never to copy.

## Before you hand it over

1. `node writing/lint.mjs <file>` from the repo root (add `--public` for the website and social posts). Node 18 or later, nothing to install. Fix every error.
2. Go through `review.md`. Every check passes.

## For repeatable jobs

The staged pipeline (brief, draft, review) is `../workspaces/write/CONTEXT.md`.

## Files

| File | What |
|---|---|
| `no-slop.md` | The words, openers, shapes and punctuation that mark slop, with what to write instead |
| `mechanics.md` | Spelling, capitals, punctuation, numbers, money, dates, units, lists, links, people |
| `channels/` | One file per channel: website, LinkedIn, email, article, case study, product UI, video, assistant |
| `examples.md` | Before and after |
| `review.md` | The checks before anything goes out |
| `lint.mjs` | The linter; it reads its word lists from `no-slop.md` and `mechanics.md` |
