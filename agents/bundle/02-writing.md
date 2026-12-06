# Softechinfra kit: writing

How to write for each channel, with before-and-after examples. Generated from the kit repository by tools/bundle.mjs; each section names its source file.

---

Source: writing/CONTEXT.md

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

---

Source: writing/channels/article.md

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

---

Source: writing/channels/assistant.md

# AI assistants

Replies written by, or for, an AI assistant: Clara on softechinfra.com, and assistants inside the products and demos we build. The voice for Clara is set in `../../design-system/brand/voice-and-copy.md` ("Clara's voice"); this file adds the rules every assistant shares.

## Every assistant

- **Brief.** Two or three sentences, then a question or a next step. Longer only when the user asks for detail.
- **Formal and warm.** Polite, plain, no slang, no jokes, no emoji.
- **One thing at a time:** one card, one link, one question.
- **Honest about what it is.** It's an assistant, it says so when asked, and it never pretends to be a person.
- **Honest about what it knows.** If it doesn't know, it says so and offers a person. It never guesses a price, a date or a fact.
- **Hands over** to a person when the stakes are real: money, a contract, a complaint, anything personal ("I can book a call with Vivek").
- **No model or vendor names** in replies unless the product's owner wants them shown.

## Structure of a good reply

1. The direct answer, in the user's terms.
2. One useful detail or option.
3. The next step: a question, a link or a button.

Example:
> Yes, we build CRMs for insurance call centres. The work usually starts with a short first sprint around one team's daily workflow. Would you like to book a 30-minute call to talk it through?

## In demos

- Scripted replies keep the "Sample reply, scripted for this demo" label (the `AssistantPanel` in `../../product-ui-kit/` does this).
- If the assistant can't answer in the demo, it says so plainly ("This demo can't answer that. Ask us on the call.").

## Before shipping an assistant

- Ask it 20 real questions, including five it shouldn't answer (prices, personal data, other clients' details). Check every reply against this file.
- Its system prompt includes the facts table and the rules in `../no-slop.md`.

---

Source: writing/channels/case-study.md

# Case studies

The story of one piece of client work. Used on the website and in proposals, **never in social posts** (see `linkedin.md`).

## What you need before writing

- The client's written permission to be named, and how they write their name.
- The facts: what they needed, what we built, when it went live, and the result. Results come from the client or from the system itself, never estimated.
- A quote only if a named person said it and approved the wording.
- Screens we may show, with personal data removed or replaced.

If any of these is missing, write the case study without that part. Never fill a gap with a guess.

## Shape

1. **Title:** what we built and for whom, in one line: "A crop-insurance call-centre CRM for [Client]".
2. **The result** in one line, with the number from the facts table.
3. **The situation:** who the client is and what wasn't working, in their terms. Two or three sentences.
4. **What we built:** the solution in plain words, with one or two real screens.
5. **How we worked:** the first sprint, the decisions that mattered, what changed along the way.
6. **The result, in full:** numbers with their source and date. What happens next for the client.
7. **The quote,** if there is an approved one.
8. **The ask:** "Planning something similar? Book a call."

Length: 300 to 700 words, and at least two visuals.

## Rules

- The client is the hero; we are the people who built it.
- Numbers word for word from the facts table, or from a source you name with a date.
- No "transformed their business". Say what changed: the screen, the step, the time.
- Don't present one client's features as our offer.

## Template

```
# [What we built] for [Client]

[The result in one line, with its number.]

## The situation
[…]

## What we built
[…]  [Screen: caption]

## How we worked
[…]

## The result
[…] (Source: [who], [date])

> "[Approved quote]"
> [Name, Role, Client]

Planning something similar? Book a call.
```

## Before publishing

- `node writing/lint.mjs case-study.md` shows no errors.
- The client approved the text, the screens and the quote.
- Every number matches the facts table or names its source.

---

Source: writing/channels/email.md

# Email

One-to-one emails: replies to enquiries, proposals sent, follow-ups and introductions. For the branded frame and signature see `../../design-system/templates/README.md`.

## Shape

1. **Subject:** what this email is, in under 8 words. "Proposal: booking platform for your clinics", not `Following up!!`.
2. **First line:** why you're writing, or the answer they asked for. No warm-up.
3. **Body:** two or three short paragraphs. Facts, then what happens next.
4. **One ask,** said once, with a date if there is one: "Could you confirm by Friday 11 Dec?"
5. **Sign-off:** "Thanks," or "Best," then your name, then the signature.

Length: under 150 words for most emails. A proposal email is a cover note; the proposal is the attachment.

## Tone

Polite, direct and human: one professional writing to another. Use their name. Thank them once, for something specific. Reply to every question they asked, in their order.

## Follow-ups

- Wait at least three working days.
- Add something new: an answer, a date, a sample, a question that helps them decide.
- Never `Just checking in` or `Bumping this to the top of your inbox`.
- After two follow-ups with no reply, stop.

## Template: reply to an enquiry

```
Subject: Re: [their subject]

Hi [First name],

Thanks for [the specific thing: your note about the booking system].

[The direct answer to their question, or what we understood they need, in two sentences.]

[What happens next: a 30-minute call to understand the workflow, then a short written plan.] Could we speak on [day, date] at [time, time zone]? Or pick a time here: softechinfra.com/contact

Best,
[Your name]
```

## Before sending

- `node writing/lint.mjs email.md` shows no errors.
- Every question they asked has an answer.
- There is one ask, and it's clear what they should do.
- Names, titles and company names are spelled as they spell them.
- Prices appear only in a proposal or quote, with currency, tax and validity (see `../mechanics.md`).

---

Source: writing/channels/linkedin.md

# LinkedIn

Posts on the Softechinfra company Page, and the lines the team adds when they reshare from their own profiles.

## Rules

- **No client stories** and **no posts about TalkCaptain or TalkDrill.** Write about who we are, how we work, what we build and what we have learned.
- **No numbers** beyond the company facts in `../../design-system/brand/brand-guidelines.md` (2017, six countries, 12+ industries).
- **No prices**, no "DM me", no engagement bait (`Agree?`, `Comment YES`).

## Shape

1. **First line:** the whole point in under 12 words. It's all most people see before "…see more".
2. **Body:** two to four short paragraphs of two or three sentences each. Not one sentence per line.
3. **The ask:** one, at the end. Usually "Book a 30-minute call: softechinfra.com/contact".
4. **Hashtags:** three, on their own last line: `#Softechinfra` plus two that say what the post is about.

Length: 40 to 150 words. A post that needs more is an article.

## Images and video

- 4:5 portrait (1080 × 1350, rendered at 2160 × 2700) for single images; a PDF for swipeable slides; 16:9, 1:1 or 4:5 for video.
- Sources and sizes: `../../design-system/templates/README.md` and `../../video/README.md`.
- The image carries one idea in large type and leaves the detail to the caption.
- Alt text on every image: what it shows, in one sentence.

## Voice

The company talking to a person: first person plural ("we"), warm, calm, specific. A founder's reshare can be first person singular and more personal, but the same rules apply.

## Template

```
[The point, in one line.]

[What it means for the reader, or what happened. Two or three sentences.]

[One more paragraph if it earns its place.]

[The one ask.]

#Softechinfra #[Topic] #[Topic]
```

## Example (a post from the first batch, Oct 2026)

```
Who will actually build this? It's a fair question to ask any software company.

At Softechinfra, the people who design your solution are the same people who build it and support it after launch. Nothing is handed from a sales team to an agency to a freelancer.

We start with a short first sprint, so you see working software early. Then we stay for years.

#Softechinfra #SoftwareDevelopment #ProductDevelopment
```

Why it works: the opening question is one buyers ask, the answer is a fact about how we work, and there is no claim we can't back.

## Before posting

- `node writing/lint.mjs post.md --public` shows no errors.
- The first line works on its own.
- Every number is in the facts table.
- Images have alt text; video has captions burned in or uploaded.

---

Source: writing/channels/product-ui.md

# Words inside a product

Labels, buttons, empty states, errors, toasts and help text inside the apps and demos we build. The parts that show them are in `../../product-ui-kit/`; the honest-demo labels are in its README.

## Principles

- **Say what happens.** A button names the action and the thing: "Book appointment", "Send reminder", "Export CSV".
- **Use the user's words,** not the database's: "Patients", not "Entities"; "Couldn't save", not "Error 500".
- **Short beats clever.** No jokes, no puns, no personality in error messages.
- **Same thing, same word,** everywhere in the product. Keep a short glossary per product.

## Patterns

| Element | Rule | Example |
|---|---|---|
| Button | Verb + object, sentence case, 1 to 3 words | Book appointment |
| Primary action | One per view | Save changes |
| Destructive action | Name what goes, and confirm it | Delete 3 appointments? This can't be undone. |
| Empty state | What will be here, why it's empty, the next action | No appointments today. New bookings appear here. [Book appointment] |
| Error | What happened, why if known, what to do. Never blame the user | Couldn't send the reminder: the phone number is missing. Add it and try again. |
| Field label | A noun, above the field | Phone number |
| Help text | Only when the label isn't enough; one sentence | We send the reminder the day before. |
| Placeholder | An example, never the label | e.g. 98765 43210 |
| Toast | What happened, in the past tense, with Undo when it can be undone | Reminder sent. [Undo] |
| Loading | Say what's loading when it takes more than a second | Loading today's schedule… |
| Confirmation | The result, not a celebration | Appointment booked for 11:30 with Dr Rao. |

## Numbers, dates and times in an interface

- Numerals always, in tabular figures, right-aligned in tables.
- Relative times for the last day ("12 min ago"), dates after that ("6 Oct").
- Time zones shown when users are in more than one.
- Units next to the value: "4.2 km", "30 min".

## In demos

- Every made-up figure, name and record carries a **Sample** label; every simulated action says so (**Demo mode**); real client data shows **Their data** with where and when it came from. See `../../product-ui-kit/README.md`.
- An assistant's scripted reply keeps its "Sample reply" label (see `assistant.md`).
- Never fake proof inside a demo: no invented reviews, ratings, counters of "people viewing" or testimonials.

## Accessibility

- Every icon-only button has a label for screen readers.
- Link and button text makes sense on its own ("Download the invoice", not "Download").
- Errors are announced and placed next to the field they're about.
- Don't rely on colour alone: a status has a word as well as a colour.

## Before handing over

- Every button says what it does.
- Every empty state and error has a next step.
- The same thing has the same name on every screen.
- `node writing/lint.mjs` on the copy file shows no errors.

---

Source: writing/channels/video-script.md

# Video scripts and captions

Scripts for product videos, explainers and social clips, and the words on screen. How the video is built is in `../../video/README.md`; the production pipeline is `../../workspaces/video/`.

## Decide first

- **The one thing** a viewer should remember, in one sentence.
- **The viewer:** who, and where they watch (LinkedIn feed with sound off, a proposal, a sales call).
- **The length:** 15 s (a teaser), 30 to 45 s (a product clip), 60 to 90 s (an explainer). Shorter is almost always better.

## Shape (30 to 45 s)

| Beat | Time | What it does |
|---|---|---|
| Hook | 0 to 3 s | The problem or the result, in one short line on screen |
| What it is | 3 to 8 s | The product or idea in one sentence |
| Show | 8 to 30 s | Two or three moments of the real screen doing the job, one idea per moment |
| Proof | optional | One number from the facts table, or nothing |
| Close | last 4 s | The logo, the one ask, the URL |

## Words on screen

- **Most viewers have the sound off.** The on-screen words must tell the whole story without a voice.
- **Up to 7 words per line,** two lines at most, on screen for at least 1.5 s plus 0.3 s per word.
- **Sentence case,** no full stops on single lines, no em dashes, no emoji.
- **Type large enough for a phone:** see `../../video/motion-for-video.md`.

## Voiceover (when there is one)

- About 150 words a minute, so a 30 s video holds about 70 words.
- Written to be said: short sentences, contractions, no lists of more than three.
- A real person's voice, or none. No synthetic voice that pretends to be a person.

## Captions

- Every video with speech gets captions, burned in for social and as a file (.srt or .vtt) where the platform takes one.
- Captions follow the speech exactly; on-screen titles can paraphrase.

## Honesty

- Demo screens with made-up data keep their **Sample** labels in the video.
- No invented numbers, clients, quotes or results, on screen or in the voice.
- Don't speed up a screen recording to make software look faster than it is without saying so.

## Template

```
Video: [title]   Length: [s]   Format: [16:9 / 9:16 / 1:1 / 4:5]   Sound: [off-first / voiceover]
The one thing: [sentence]

| # | Time | On screen (words) | Visual | Voice (optional) |
|---|---|---|---|---|
| 1 | 0–3 s | […] | […] | […] |
| 2 | 3–8 s | […] | […] | […] |
| … | | | | |
| n | last 4 s | Book a call · softechinfra.com | End card | |
```

## Before handing over

- Read only the "On screen" column: does it tell the story?
- `node writing/lint.mjs script.md` shows no errors.
- Every number is in the facts table.

---

Source: writing/channels/website.md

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

---

Source: writing/examples.md

# Before and after

Pairs of the same message, written badly and then in our voice. Read them to calibrate your ear. Don't copy the "after" lines into new work: each one fits its own situation.

| Where | Before | After | Why |
|---|---|---|---|
| Website hero | Empowering businesses with cutting-edge, AI-powered digital transformation. | AI-first solutions, built to run your business. | Says what we sell and for whom; no hype words |
| Website line | We are a world-class team delivering end-to-end solutions across the globe. | We design the solution, build the software and the AI inside it, and keep it running. | Names the three things we actually do |
| About | With years of experience and a passion for excellence, we've helped countless clients succeed. | Founded in India in 2017, with clients in six countries. | Two facts from the facts table instead of three claims |
| LinkedIn opener | 🚀 Big news! We're thrilled to announce something HUGE. | Softechinfra has a new brand. | The news in the first line, no emoji, no build-up |
| LinkedIn body | It's not just software. It's a partnership. | The people who design your solution are the same people who build it and support it after launch. | Replaces a contrast reveal with a fact about how we work |
| Email opener | I hope this email finds you well! I just wanted to quickly reach out regarding… | Thanks for your note about the booking system. Here is what we'd suggest. | Starts with them and with the answer |
| Email follow-up | Just bumping this to the top of your inbox. Any thoughts? | I've attached a sample of the weekly report we discussed. Could you confirm the scope by Friday 11 Dec? | Adds something new and makes one clear ask |
| Proposal | Our robust methodology ensures seamless delivery of mission-critical deliverables. | We start with a short first sprint. You see working software at the end of it and decide what comes next. | Describes the method instead of praising it |
| Case study result | The client saw a massive improvement in efficiency thanks to our innovative solution. | [The result with its number, word for word from the facts table, and its source.] | A result is a number with a source, or it isn't written |
| Button | Submit | Book appointment | Says what happens |
| Empty state | Oops! Nothing to see here 😅 | No appointments today. New bookings appear here. | Says what will be there and stays calm |
| Error | An unexpected error has occurred. Please try again later. | Couldn't send the reminder: the phone number is missing. Add it and try again. | What happened, why, and what to do |
| Video on screen | Revolutionising the way you work — forever. | Book a visit in one step | Short, concrete, readable in 2 seconds |
| Assistant | Great question! As an AI language model, I'd be happy to help you explore our many offerings. | Yes, we build platforms for insurance teams, such as call-centre CRMs and broker portals. Would you like to book a 30-minute call to talk it through? | Answers, then offers one next step |
| Docs heading | Methodology Overview And Key Considerations | How the booking flow works | Sentence case, and says what the section tells you |
| Release note | Various bug fixes and performance improvements. | Fixed: reminders sent twice when an appointment was moved. | A reader can tell whether it affects them |

## Three habits behind every "after"

1. **Name the thing.** A screen, a step, a person, a number with a source.
2. **Cut the warm-up and the wrap-up.** Start at the point and stop at the next step.
3. **Trust the reader.** No exclamation marks, intensifiers or adjectives asking them to be impressed.
