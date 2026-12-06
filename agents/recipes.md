# Recipes

Prompts that work, for the jobs we do most. Each assumes the assistant has the kit (set up with `setup-chatgpt.md` or `setup-claude.md`, or working in the repo). Replace the [brackets], paste your material underneath, and check the result as the last line says.

## LinkedIn post

```
Write a LinkedIn post for the Softechinfra company Page.
Reader: [role, e.g. operations heads at insurance companies].
The point: [one sentence].
Use the LinkedIn channel guide and the No slop guide. Facts only from the facts table.
Show me the brief (reader, job, facts, ask) first, then the post and one alternative first line.
```
Check: `node writing/lint.mjs post.md --public` and the first line on its own.

## Reply to an enquiry

```
Reply to this enquiry as [name, role] at Softechinfra. Follow the email channel guide.
Answer every question they asked, in their order. One ask: [a 30-minute call / a document / a date].
Under 150 words. No prices.
[paste their email]
```
Check: every question answered; one ask.

## A web page section

```
Write the "[section]" section of the [page] page on softechinfra.com.
Its job: [what the visitor should know or do]. Follow the website channel guide:
a short heading, one to three sentences, the visual it needs, at most one call to action.
```
Check: `--public` lint; the section names its visual.

## Proposal

```
Use the document workflow (outline, draft, layout, check) to make a proposal from these notes.
Client: [name as they write it]. Contact: [name, role].
Start with the outline and the facts list, including prices with currency, tax and validity. Stop for my review.
[paste notes, scope, emails]
```
Check: every fact against the outline; no `[` left in the PDF.

## A user guide chapter or how-to page

```
Write a how-to page for [product], for [role]: "[task as a verb phrase]".
Use the how-to template and the documentation principles. Steps numbered, one action each,
each ending with what the reader sees. Mark where screenshots go, with captions.
[paste notes or describe the screens]
```
Check: one task per page; every step has a result.

## Release notes

```
Turn these changes into release notes for [product] [version], released [date], using the
release notes template. One line per change, written as what users see. Highlights: at most three.
Leave out internal-only changes.
[paste commits, tickets or notes]
```
Check: no "various fixes"; every line tells a user whether it affects them.

## Runbook or SOP

```
Write a runbook for "[procedure]" using the runbook template. The reader is the person on duty,
under pressure. Every command copyable, every step with its expected result, a rollback section.
[paste the steps as you do them today]
```
Check: someone else follows it without asking you anything.

## A 30-second product video

```
Write a 30-second product video for [product] using the video script guide.
The one thing viewers should remember: [sentence]. Sound off first: on-screen words carry the story.
Give me the script table (time, on-screen words, visual), then the spec for the video workspace.
Demo screens keep their Sample labels.
```
Check: read only the on-screen column; it tells the story.

## A demo screen plan

```
Plan a product demo for [client or industry] using the demo workflow (brief, screens).
Jobs to show: [two or three user verbs]. Accent: [Evergreen or the client's colour].
Start from the nearest sample in the product UI kit. Every made-up figure is labelled Sample.
```
Check: one job and one primary action per screen.

## A social image

```
Make a [LinkedIn 4:5 image / share image] that says: "[headline]".
Use the design workflow: brief first, then at most two concepts from the brand templates.
Evergreen the only accent, Host Grotesk, the official logo file. Give me the HTML.
```
Check: render with `sh tools/still.sh` and look at it at phone size.

## A diagram

```
Draw [what] as a Mermaid diagram with the brand theme from the diagrams guide.
One idea, up to 12 boxes, left to right, boxes labelled with nouns and arrows with verbs.
Highlight [the one path] with the focus class. Give a one-line caption and alt text.
```

## De-slop someone's draft

```
Review this draft against the No slop guide and the review checklist. Fix the words, openers,
shapes and punctuation, keep the meaning and the facts, and list each change in one line.
Flag any number or claim without a source instead of fixing it.
[paste draft]
```
Check: lint shows 0 errors; the facts didn't change.
