# Articles

Blog posts, guides and explainers that people find through search or through AI answers.

## Before writing

Write these four lines first, and keep them at the top of the draft until it's done:
- **The reader:** one person, with their role and their situation.
- **The question:** what they typed or asked, in their words.
- **The answer:** in two sentences. If you can't write it, you aren't ready to write the article.
- **The sources:** where every fact and number will come from.

## Shape

1. **Title and H1:** the question or the answer, in the reader's words. One search intent per article.
2. **First paragraph:** the answer, in two or three sentences. The rest of the article is the detail.
3. **Body:** sections with headings that say what each one tells you. Steps as a numbered list, comparisons as a table, a diagram when something has parts or a flow (see `../../documentation/diagrams.md`).
4. **The end:** what to do next, and a link to the matching solution or case study.

Length: as long as the answer needs. Usually 800 to 1,800 words. Never padded to hit a number.

## Rules

- **A source for every number,** linked where it's stated. Our own numbers come from the facts table.
- **Experience, not summary.** Say what we have seen when building these systems: the decision, the trade-off, the thing that went wrong. That is what search engines and readers reward, and what a model can't make up.
- **No filler sections:** no "What is X?" if the reader already knows, no FAQ unless the questions are real ones people ask.
- **Internal links** to the matching solution page and case study, with link text that says where they go.
- **Live URLs never change.** An article's intent stays in its title and H1.
- **Authorship:** a real person's name, with their role, on every article.

## Template

```
# [The question or the answer, in the reader's words]

[The answer in two or three sentences.]

## [What the reader needs first]
[…]

## [The steps / the options / how it works]
[…]

## [What we have learned building these]
[…]

## What to do next
[One step, and a link to the matching solution or case study.]
```

## Before publishing

- `node writing/lint.mjs article.md --public` shows no errors.
- The title, H1 and first paragraph answer the same question.
- Every number has a source next to it.
- Read the first paragraph alone: does it answer the question?
