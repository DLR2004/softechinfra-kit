# Documentation principles

How Softechinfra documentation works: the user guides, help centres, API references, release notes, runbooks and handover packs we write for our own products and for the systems we build for clients. Words follow `../writing/`; this file covers what makes documentation useful.

## What good documentation does

A reader arrives with a job to do and leaves when it's done. Everything here serves that.

1. **Answers the reader's question on the page they land on.** Most readers arrive from search or a link, not from page one.
2. **Is correct for the version they have.** Wrong docs are worse than none.
3. **Shows the screen.** A step that names a button shows the button.
4. **Is maintained.** Every document has an owner and a date it was last checked.

## Four kinds of page

Every page is one kind, never a mix. Mixing is the main reason documentation feels hard to use.

| Kind | The reader is | The page | Title starts with |
|---|---|---|---|
| **Tutorial** | New, learning by doing | A guided first success, start to finish, with nothing optional | "Get started with…", "Your first…" |
| **How-to** | Working, with a goal | The steps for one task, assuming the basics | A verb: "Book an appointment" |
| **Reference** | Working, looking something up | Every option, field, endpoint or error, complete and consistent | The thing: "Appointments API" |
| **Explanation** | Thinking, deciding | How it works and why, the trade-offs | "How… works", "About…" |

Release notes, runbooks, handover packs and proposals are documents with their own shapes: see `doc-types.md`.

## Rules for every page

- **One job per page,** named in the title, in the reader's words.
- **The first paragraph says** what the page helps with and who it's for, in two sentences.
- **Prerequisites first:** what the reader needs before starting (access, a role, a file).
- **Steps are numbered,** one action each, in the order of the screen. Each step names the control in bold, as it appears on screen, and ends with what the reader should see.
- **Warnings come before the step** they apply to, not after.
- **Examples are real or clearly made up.** Made-up data is labelled Sample, and never looks like a real person's details.
- **Headings say what the section tells you** ("Cancel a booking", not "Cancellation").
- **Link, don't repeat.** If something is explained on another page, link to it.
- **Short pages win.** If a page covers two tasks, split it.

## Screens and figures

- Capture at 1440 px wide for desktop and 390 px for phone, at 2× density.
- Crop to the part of the screen the step is about; keep enough around it to find it.
- Mark controls with numbered markers that match the step numbers. No arrows drawn by hand, no red boxes.
- Every figure has a caption that says what it shows, and alt text.
- Replace or blur personal data. Never use a client's real records without written permission.
- Re-capture when the screen changes; an outdated screenshot is a wrong instruction.

## Versions and dates

- Every document shows the product version it describes and the date it was last checked.
- Release notes are dated and versioned; nothing is "new" without a date.
- When behaviour changes, update the page and say what changed in the release notes.

## Accessibility

- Headings in order (H1, H2, H3), never skipped for size.
- Link text that makes sense on its own.
- Tables for data, not for layout. Code in code blocks, never in images.
- Colour is never the only signal: callouts have a word ("Note", "Warning") and an icon.
- PDFs keep their text selectable and their reading order right.

## Ownership

Each document's front matter or footer names an **owner** (a role or a person) and a **review date**. The owner checks it at least every six months and after every release that touches it.
