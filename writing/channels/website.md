# Website

Pages and sections on softechinfra.com, and landing pages made with the brand.

## The page in one line

Every page has one job and one search intent. Write them down before anything else:
- **Job:** what the visitor should do next (usually "Book a call" or "Plan your solution").
- **Intent:** what they typed or wondered to land here ("CRM for an insurance call centre").

The intent goes in the title tag and the H1, in the visitor's words.

## Headlines

- Lead with the **solution and the outcome**, not with us: "AI-first solutions, built to run your business."
- Up to about 10 words. One idea.
- No question headlines unless it's the visitor's own question (FAQ).
- Sentence case. A full stop only on the home page statement.

## Sections

A page is a run of sections, and each one has:
1. a **short heading** that says what the section tells you ("How we'll work", not "Methodology");
2. **one to three sentences** under it;
3. **a visual:** a real screen, a diagram, a number from the facts table, a client logo we may show. A section that is only text needs a visual or needs to go;
4. **at most one call to action**, worded as in `../../design-system/brand/voice-and-copy.md` ("Book a call", "See our work").

## Proof

- Industries are evidence, not the headline: show where we have delivered, each with its client and result.
- Client names, logos and results only from the facts table, and only where client stories are allowed (the website and proposals).
- Never "trusted by" logos we haven't been given permission to show.

## Words that recur

| Use | For |
|---|---|
| Book a call | The main action, everywhere |
| Plan your solution | Starting a project brief |
| See our work | Case studies |
| We design, build and run software and AI. | The signature line |

## Meta

- **Title tag:** the intent first, then " | Softechinfra". 50 to 60 characters.
- **Meta description:** what the page answers, in one or two plain sentences, 140 to 160 characters. No hype words.
- **Share image:** from `../../design-system/templates/share-image.html`.

## URLs

Live URLs never change. If a page must move, it gets a 308 redirect recorded in one place. Slugs are lower case with hyphens and say what the page is.

## Before publishing

- `node writing/lint.mjs page.md --public` shows no errors.
- The H1, title tag and first paragraph answer the same intent.
- Every section has a visual and at most one action.
- Every number and client is in the facts table.
