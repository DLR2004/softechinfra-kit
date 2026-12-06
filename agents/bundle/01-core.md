# Softechinfra kit: core

The rules that always apply, the brand, the voice, No slop, mechanics and the review checks. Read this first. Generated from the kit repository by tools/bundle.mjs; each section names its source file.

---

Source: AGENTS.md

# Softechinfra kit: instructions for agents

You are working in Softechinfra's kit: the brand, the writing system, the documentation system, the product UI kit and the video system, in one repository. Softechinfra is a software and AI company, founded in India in 2017, with clients in six countries. We design the solution, build the software and the AI inside it, and keep it running.

Read this file first. Then go to `CONTEXT.md` to find the files for your task, and load only those.

## Rules that always apply

1. **Facts.** Only the facts in `design-system/brand/brand-guidelines.md` ("Facts we can state"), word for word. Never invent a number, client, quote, testimonial, rating, award or result. If you need one you don't have, leave a visible gap (`[NEEDED: …]`) and ask.
2. **Client stories** only on the website and in proposals, never in social posts. No posts about TalkCaptain or TalkDrill.
3. **Prices** never on public pages or posts. Proposals and quotes state currency, tax and validity.
4. **Voice.** Plain, specific, professional. British English, sentence case, active voice, one call to action. Canonical rules: `design-system/brand/voice-and-copy.md`.
5. **No slop.** Nothing from `writing/no-slop.md`: no hype words, warm-up openers, contrast reveals, em dashes, emoji or exclamation marks. Run `node writing/lint.mjs <file>` on anything you write.
6. **Name.** Softechinfra: one word, capital S only.
7. **Logo.** Only the files in `design-system/logo/`. Never typed in a font, recoloured, stretched, or put in a badge or circle.
8. **Look.** Evergreen `#0F7B55` is the only accent, on cream `#F6F5F1`, white and ink `#121317`. Host Grotesk, 500 for headings and 400 for text, never 700. No gradient washes, AI glows, glossy 3D or stock photos.
9. **Product demos** use `product-ui-kit/` and stay honest: made-up data labelled Sample, simulated actions labelled Demo mode, real client data labelled Their data with its source.
10. **Clients stay apart.** A client's names, data, colours and copy never go into this kit. Their work lives in their own folder or repo.
11. **Legal details.** Ask before printing the company's registered name, address or tax numbers on anything.
12. **Check your work** before you hand it over: `writing/review.md` for text; the audit in the stage you're running for everything else.

## Folder map

```
softechinfra-kit/
├── AGENTS.md          you are here: the rules
├── CLAUDE.md          loads this file for Claude Code
├── CONTEXT.md         task routing: which files to load
├── SKILL.md           makes the repo a Claude Code skill
├── design-system/     the brand: logo, colour, type, tokens, layout, components, motion, templates, A4 documents
├── writing/           the writing system: no slop, mechanics, channel guides, examples, review, the linter
├── documentation/     the documentation system: principles, document types, formats, diagrams, templates
├── product-ui-kit/    React 19 + Tailwind 4 parts for the inside of product demos, with samples and docs pages
├── video/             the video system: HTML compositions, the renderer, templates and renders
├── workspaces/        staged pipelines: write, document, video, demo, design
├── agents/            setup for ChatGPT, Claude and other tools; instructions; knowledge bundle; recipes
└── tools/             small helpers: copy a template, render a still, build the bundle, check the repo
```

## How work flows

- **Quick jobs** (a line, a short reply, a button label): load the area's `CONTEXT.md`, do it, run the linter.
- **Jobs that matter** (anything public, anything for a client): run the matching workspace in `workspaces/`, stage by stage, stopping at each checkpoint.
- **Learn from the guides, not from old outputs.** Never copy the style of a previous piece of work; follow the reference files.

## Triggers

| Say | The agent |
|---|---|
| `status` | Shows each workspace's stages as COMPLETE or PENDING (see `workspaces/CONTEXT.md`) |
| `next` | Runs the next pending stage in the current workspace |
| `lint <file>` | Runs `node writing/lint.mjs <file>` and fixes what it finds |

---

Source: design-system/brand/brand-guidelines.md

# Softechinfra brand guidelines

Version 1.0, 6 October 2026. These describe the brand as it is live on softechinfra.com.

## Who we are

Softechinfra is a software and AI company, founded in India in 2017, with clients in six countries. We design the solution, build the software and the AI inside it, and keep it running.

- **What we sell:** solutions. Platforms, web and mobile apps, AI agents, AI inside existing products, workflow automation and knowledge assistants.
- **How we work:** the people who design a solution are the people who build and support it. We start with a sprint and stay for years.
- **Who buys:** owners, operations heads and product leads at growing businesses in education, insurance, finance, healthcare, enterprise and commerce.
- **What sets us apart:** we lead with AI and automation, and we have the engineering to back it, because we build and run software every day.

## Positioning

**AI-first solutions, built to run your business.**

- We're a **solutions company**, not an app or web agency. We use whatever technology fits the problem.
- **AI and automation lead** the capabilities. Product engineering backs them up.
- **Industries are evidence, not the headline.** The hero names solutions. Industries appear as where we've delivered, each with its clients.
- **Clients are the proof.** We show named work and real results, never one client's feature list as our offer.

## The lines we use

| Line | Where |
|---|---|
| AI-first solutions, built to run your business. | The home page headline |
| We design the solution, build the software and the AI inside it, and keep it running. | The model, under headlines and in menus |
| We design, build and run software and AI. | The signature line: footer, social banners, share images |
| Serving across education, insurance, finance, healthcare and enterprise, since 2017. | Under the hero |
| Have a project in mind? Let’s plan it together. | The closing invitation |
| Clarity in 30 minutes. | The booking promise |

## Personality

| We are | So we sound | Not |
|---|---|---|
| **Clear** | Short sentences, named things, one idea at a time | Jargon, buzzwords, vague claims |
| **Confident** | We say what we do and what we've delivered | Boastful, superlatives, "world-class" |
| **Professional** | A properly run company: calm, precise, polite | Casual slang, jokes, hype |
| **Human** | We talk to a person about their business | Corporate passive voice |
| **Honest** | Real numbers from real clients, or no number | Invented statistics, inflated counts |

## Facts we can state

Use only these numbers, word for word. If a document needs a number that isn't here, leave it out and ask.

**The company**
| Fact | Wording |
|---|---|
| Founded | Founded in India in 2017 |
| Founder | Vivek Kumar, Founder and CEO |
| Reach | Clients in six countries: India, the UK, the US, the UAE, Germany and France |
| Breadth | 12+ industries, from edtech and insurance to oil and gas |

**Client work** (fine in proposals and on the website; **never in social posts**)
| Client | Wording |
|---|---|
| Reliance General Insurance (India) | A crop-insurance call-centre CRM: 2.5M+ farmer records, about 50 telecallers, in production since 2021 |
| Radiant Finance (India) | A loan platform from field visit to disbursal: ₹5 crore+ in loans disbursed |
| Insofy (India) | An insurance-broker platform: 500+ agents onboarded, 8 product lines |
| Applied View (Dubai) | A professional network: 63,000+ company pages, on iPhone, iPad, Android and web |
| Dynamatix (London) | A staff intranet with an AI assistant: used daily by 73 staff across 29 teams |
| Paleophilatelie (Germany) | A 784-page site rebuilt without changing a word: 16,000+ images, 1,025 redirects kept |
| ChipMakersHub (India) | A new site, live in 10 days |
| Avanza OFESS (Dubai) | An oilfield-equipment site: 16 product categories |
| Oasis Manors (California; its logo reads "Oasis Homes") | A back office for assisted-living homes: 17 state forms filled in one click |

**Products and partners**
| Fact | Wording |
|---|---|
| TalkDrill (technology partner) | 30K+ learners, 100K+ AI tutor sessions |
| Talk to God · Gita AI | 500,000+ questions answered |

Also never "200+ residents" for Oasis Manors.

**Prices:** never on public pages (the website, social posts). Proposals and quotes do carry prices: state the currency, what's included, tax and how long the price holds. Never take a price from the website's old pages or calculators.

## Our name

- **Softechinfra**: one word, capital S only. Never "SofTechInfra", "Softech Infra", "SOFTECHINFRA" or "STI".
- The logo is always the official file. Never type the name in a font to stand in for the logo.

## Partners

TalkCaptain and TalkDrill are our **technology partners**. The site shows them in the footer's "Technology partners" block and as "Powered by TalkCaptain" on AI agent offers.
- The badge always links to talkcaptain.com.
- Use their official logos (`../partners/`), as they supply them, at the same visual weight as each other.
- On dark backgrounds, show partner logos in grey (monochrome, 60% white), never recoloured.
- Don't present them as "our own products" on Softechinfra.

## Clara

Clara is the site's solutions advisor: an AI that answers questions, suggests solutions and books calls. She is formal and helpful, and introduces herself as Clara. Her avatar is the Turn mark on an Evergreen disc, and her "thinking" state is the mark's half turn.

## The look in one paragraph

Warm, light pages with one accent. A cream canvas, ink type in Host Grotesk, and Evergreen for actions and the logo. White cards and panels sit on a 1 px line rather than heavy shadows. Real proof (client logos, product screens in device frames, numbers) does the visual work. There's one dark band per page at most, and the footer is a single ink block signed with the logo. Motion is soft and short, and nothing waits for an animation to become readable.

## Do and don't

**Do:**
- Lead with the solution and the outcome.
- Show real clients, real screens and real numbers.
- Keep one accent colour, and let white space and type carry the page.
- Write the way a senior engineer would explain it to a business owner.

**Don't:**
- Use gradient washes, purple-blue "AI" glows, pastel fields or glossy 3D.
- Put a letter inside a badge or a disc as a logo.
- Make a page that's mostly text. Every section needs a visual.
- Invent numbers or claims, or quote prices.
- Call ourselves an "AI-native product studio" (the old positioning).

See also: [voice and copy](voice-and-copy.md), [logo](../logo/README.md), [colour](../color/color.md), [typography](../typography/typography.md).

---

Source: design-system/brand/voice-and-copy.md

# Voice and copy

How Softechinfra writes: on the website, in proposals, posts, emails and Clara's answers.

## The rules

1. **Plain and specific.** Short sentences. Name the thing ("a claims call-centre CRM"), not the category ("a robust digital solution").
2. **Solutions first.** Say what the buyer gets, then how. Industries and clients are the evidence.
3. **Real facts only.** Use the numbers in the [fact list](brand-guidelines.md#facts-we-can-state), word for word. If you can't source a claim, cut it.
4. **No prices on public pages** (the website, social posts, Clara): no rates, budgets, "from $X" or savings in money. Scope, effort and timelines are fine ("a 4-week sprint"). Proposals and quotes sent to a client do carry prices (see the brand guidelines).
5. **Professional.** A properly run company talking to a business owner: calm, polite, never cute.
6. **Active voice, present tense.** "We build and run it", not "It will be built and maintained".
7. **No em dashes in body copy.** Use a full stop, a comma or a colon.
8. **One idea per sentence, one call to action per section.**

## Calls to action

| Use | Text |
|---|---|
| The main action, everywhere | **Book a call** |
| Starting a project brief (home estimator, footer) | **Plan your solution** |
| The founder's calendar | **Book a 30-minute call** (with Vivek's photo) |
| Secondary links | **See our work**, **All solutions**, **Read the case study**, **Read the article** |

Buttons say exactly what happens. No "Learn more" as a main button, no "Submit", no "Click here".

## Words

| Prefer | Avoid |
|---|---|
| solutions, platforms, apps, AI agents, automation | digital transformation, synergy, end-to-end ecosystem |
| we design, build and run | we leverage, we empower, we unlock |
| clients in six countries | global leader, world-class, best-in-class |
| case study, our work | proof (sounds like we're on trial), portfolio showcase |
| serving across education, insurance… | market by market, verticals |
| AI agents for calls and chat | chatbots that revolutionise, cutting-edge AI |
| keep it running | 24/7 support (unless contracted) |
| a person makes the decision | fully autonomous, replaces your team |

## Formatting

- **Headings:** sentence case ("Have a project in mind?"), no full stop unless it's a statement on the home page.
- **Numbers:** numerals with a plus for "more than" (2.5M+, 500+, ₹5 crore+). Indian amounts in crore and lakh.
- **Dates:** 6 October 2026, or 6 Oct 2026 in tight spaces.
- **Lists:** short items, no full stops unless they're full sentences.
- **Product and company names:** as their owners write them: TalkCaptain, TalkDrill, and each client's own spelling.

For example Reliance General Insurance, and Oasis Manors (its logo reads "Oasis Homes").

## Examples

| Before | After |
|---|---|
| We are an AI-native product studio shipping production AI. | We design, build and run software and AI. |
| One senior team for platforms, apps and AI. | The people who design your solution are the people who build and support it. |
| Proof, market by market. | Serving across education, insurance, finance, healthcare and enterprise. |
| Built on a ₹40k/month AWS bill. | Built on a lean AWS bill. |
| AI products of our own, including TalkCaptain and TalkDrill. | (Leave it out. Partners appear as technology partners.) |

## Clara's voice

Formal, warm and brief: two or three sentences, then a question or a next step. She names herself once, offers one card or link at a time, never guesses a price, and hands over to a person ("I can book a call with Vivek") when it matters.

## SEO writing

The SEO rules that touch every page:
- one search intent per page, in the title and the H1;
- a source for every number;
- no em dashes in body copy;
- internal links to the matching solution and case study.

Page URLs never change; a page's search intent stays in its title and H1.

---

Source: writing/no-slop.md

# No slop

Slop is text that could be about any company, written by anyone. It is padded, vague and sure of itself, and readers spot it in one line. After that they stop trusting the rest, including the parts that are true.

This file lists what slop looks like and what we write instead. `lint.mjs` reads the tables marked `lint:` below, so this file is the one source for the checks. Edit a table here and the linter follows.

## The three tests

Before anything goes out, every sentence passes all three.
1. **The swap test.** Could a competitor publish this sentence unchanged? Then it says nothing about us. Name the thing, the step or the result.
2. **The so-what test.** Does the reader learn something they didn't know, or get something they can do? If not, cut it.
3. **The proof test.** Could we show a source, a screen or a contract for this claim? If not, cut it or label it (Sample, estimate, plan).

## Words and phrases

Hype words claim quality instead of showing it. Use the plain word, or say what the thing does.

| Avoid | Write instead |
|---|---|
| `leverage`, `leverages`, `leveraging`, `utilise`, `utilize`, `utilising` | use |
| `robust`, `powerful`, `cutting-edge`, `state-of-the-art`, `next-generation`, `best-in-class`, `world-class`, `industry-leading` | What it does, and how well, with a number you can source |
| `seamless`, `seamlessly`, `effortless`, `effortlessly`, `frictionless` | What the user no longer has to do ("no copying between screens") |
| `unlock`, `unlocks`, `empower`, `empowers`, `elevate`, `elevates`, `supercharge`, `harness`, `revolutionise`, `revolutionize`, `game-changer`, `game-changing` | The change itself: "staff book a visit in one step" |
| `delve`, `deep dive`, `tapestry`, `realm`, `the digital landscape`, `the AI landscape`, `navigate the complexities` | Start with the point |
| `crucial`, `pivotal`, `paramount` | Why it matters, said once |
| `myriad`, `plethora` | The number, or two named examples |
| `holistic`, `end-to-end`, `ecosystem`, `synergy`, `synergies`, `digital transformation` | The parts: "we design, build and run it" |
| `innovative`, `AI-powered`, `AI-driven`, `intelligent automation` | What the AI does: "reads the form and fills in the record" |
| `comprehensive`, `meticulous`, `meticulously` | Show the coverage: list what is included |
| `foster`, `bolster`, `streamline`, `streamlines`, `optimal` | improve, speed up, cut, best (and say by how much, with a source) |
| `a testament to`, `stands as a`, `serves as a` | is |
| `actionable insights`, `data-driven`, `mission-critical`, `move the needle`, `low-hanging fruit`, `circle back`, `touch base`, `best practices` | Plain words: "a report that shows which leads went quiet" |
| `click here` | Link text that says where it goes |

Words we keep on purpose: **solutions**, platform, app, AI agent, automation. They are the brand's own words (see `../design-system/brand/voice-and-copy.md`).

## Openers and closers

Slop warms up before it starts and sums up after it finishes. Start with the point; end on the next step.

| Avoid | Write instead |
|---|---|
| `In today's fast-paced world`, `In today's digital age`, `In an ever-evolving`, `Now more than ever` | The reader's problem, or the news |
| `Are you ready to`, `Imagine a world`, `Look no further`, `Say goodbye to`, `What if I told you` | The point |
| `We're excited to announce`, `We are excited to`, `We're thrilled`, `We are thrilled`, `We are delighted to` | The news: "The new website is live." |
| `I hope this email finds you well`, `I hope this message finds you well` | Why you are writing |
| `It's important to note`, `It is important to note`, `It's worth noting`, `Needless to say`, `It goes without saying` | Say it, or cut it |
| `In conclusion`, `In summary`, `To sum up`, `At the end of the day` | The next step |
| `Moreover`, `Furthermore`, `Additionally` | A new sentence, or "also" |
| `Let's dive in`, `Let that sink in`, `Here's the thing`, `The best part?`, `The result?`, `The secret?` | Cut it |
| `Agree?`, `Thoughts?` | A real question you want answered, or nothing |

## Softeners and intensifiers

These are warnings, not errors: sometimes they are right. Most of the time the sentence is stronger without them.

| Usually cut | Why |
|---|---|
| `very`, `really`, `truly`, `incredibly`, `extremely`, `highly`, `absolutely` | They ask the reader to feel something the facts should earn |
| `just`, `simply`, `easily`, `obviously`, `of course` | They tell the reader a task is easy; if it isn't, they feel slow |
| `potentially`, `arguably`, `somewhat` | Hedges; one per claim at most, and only when it is true |
| `ensure`, `ensures`, `ensuring` | Say what actually happens: "checks", "stops", "keeps" |

## Shapes to avoid

The linter can't see these. Look for them when you read your draft out loud.

| Shape | Looks like | Do instead |
|---|---|---|
| **The contrast reveal** | "It's not a tool. It's a partner." / "not just X, but Y" | Say what it is |
| **The automatic three** | Three adjectives, three clauses, three bullets, every time | As many as are true: often one or two |
| **The colon reveal** | "The result? A faster team." | "The team now closes a claim in one call." |
| **The one-line drama** | Every sentence its own paragraph | Paragraphs of two to four sentences |
| **The question nobody asked** | "Ever wondered why…?" | Open with the answer |
| **The echo ending** | A last paragraph that repeats the first | End on the next step, or stop |
| **The hedge stack** | "may potentially help to improve" | "improves", with the evidence; or cut |
| **The noun pile** | "the implementation of the optimisation of" | Verbs: "we sped it up" |
| **The hidden actor** | "Mistakes were made." "It was decided." | Name who did it |
| **The vague crowd** | "Many businesses", "studies show", "experts agree" | Name them, cite them, or cut |
| **The fake balance** | "Whether you're a startup or an enterprise…" | Write to one reader |
| **The AI overclaim** | "fully autonomous", "replaces your team", "never makes mistakes" | Say what it does and where a person decides |

## Punctuation and formatting

- **No em dashes** (—), and no spaced dashes ( – ) used as one. Use a full stop, a comma, a colon or brackets. The linter treats them as errors.
- **No exclamation marks** in company text. Quotes from real people keep theirs.
- **No emoji** in anything sent under the Softechinfra name: posts, emails, documents, product text.
- **Sentence case** for every heading and button ("Book a call", not "Book A Call").
- **Bold** marks the one phrase a skimmer needs per paragraph at most. Never a whole sentence.
- **Bullets** are for three or more parallel items. Reasoning goes in sentences.
- **Headings** only on text longer than about 150 words.
- **Arrows** (→, ↗) only in links inside an interface ("See our work →"), never as bullets.
- **Hashtags** only on LinkedIn: three, at the end (see `channels/linkedin.md`).

## Claims

- **Numbers** come from the facts table in `../design-system/brand/brand-guidelines.md`, or from the document's own scope, time or price. Anything else is cut, or labelled ("Sample", "estimate", "target").
- **Never invent** a client, a quote, a testimonial, a rating, a logo, an award or a result. Leave a gap and ask.
- **"Trusted by"** only above names we can show and have permission to show.
- **Name the specific thing.** "A booking screen for front-desk staff" beats "an intuitive interface".

## One example

| Before | After |
|---|---|
| In today's fast-paced world, businesses need robust, AI-powered solutions that seamlessly streamline operations. That's where we come in! | We design the solution, build the software and the AI inside it, and keep it running. We start with a short first sprint, so you see working software early. |

The after version says what we do and how a project starts, and both are true. See `examples.md` for more pairs.

---

Source: writing/mechanics.md

# Mechanics

Spelling, numbers, money, dates and the other small things that make text look looked-after. The voice itself is in `../design-system/brand/voice-and-copy.md`; this file is the house style under it.

## Spelling

British English everywhere, including for clients in the US. `lint.mjs` flags the American forms in the second column (and their -s, -ed, -ing and -ation forms). Code, URLs and product names keep their own spelling.

| Write | Not |
|---|---|
| colour | `color` |
| organise, organisation | `organize`, `organization` |
| analyse | `analyze` |
| behaviour | `behavior` |
| centre | `center` |
| favourite | `favorite` |
| catalogue | `catalog` |
| cancelled, travelled, labelled, modelling | `canceled`, `traveled`, `labeled`, `modeling` |
| fulfil, enrol | `fulfill`, `enroll` |
| optimise, prioritise, recognise, customise | `optimize`, `prioritize`, `recognize`, `customize` |
| authorise, summarise, realise, emphasise | `authorize`, `summarize`, `realize`, `emphasize` |
| finalise, standardise, visualise, digitise | `finalize`, `standardize`, `visualize`, `digitize` |
| minimise, maximise, personalise, categorise | `minimize`, `maximize`, `personalize`, `categorize` |
| apologise, specialise | `apologize`, `specialize` |
| defence, ageing | `defense`, `aging` |

Also: **licence** is the noun, **license** the verb; **practice** the noun, **practise** the verb; **program** for software, **programme** for a plan of events.

## Capitals

- **Sentence case** for headings, buttons, menu items, table heads and titles of our own documents.
- **Our name** is Softechinfra: one word, capital S only. Never "SofTechInfra", "Softech Infra", "SOFTECHINFRA" or "STI".
- **Other names** as their owners write them (TalkCaptain, TalkDrill, iPhone, LinkedIn).
- **Job titles** take capitals after a name ("Vivek Kumar, Founder and CEO") and not in running text ("our founder").
- **Product features** are not proper nouns: "the booking screen", not "the Booking Screen".

## Punctuation

- **Full stops** end every sentence, including in bullets that are sentences. Headings and buttons don't take them.
- **No serial comma** unless it prevents a misreading: "India, the UK and the US".
- **Quotes:** double quotation marks; the full stop goes inside only if it belongs to the quote.
- **Colons** introduce a list or an explanation; the word after one is lower case unless it's a name.
- **Brackets** for asides that must stay; most asides should go.
- **Ampersands** only in names that use them. Write "and".
- **Ranges:** an en dash with no spaces in tables and UI ("200–700 ms"), "to" in sentences ("from 10 to 12 weeks").
- **Dashes as punctuation:** none. See `no-slop.md`.

## Numbers

- **One to nine** in words in running text; **10 and up** in numerals. Always numerals for measurements, money, percentages, data, versions, steps and anything in an interface.
- **Thousands:** "1,025" and "16,000+". Indian amounts use Indian grouping (see Money).
- **Big numbers:** "2.5M+" in tight spaces and stats, "2.5 million" in prose.
- **More than:** a plus after the number ("500+"). Never "over 500" next to a "500+" elsewhere: pick one per piece.
- **Percentages:** "94.6%", no space. Say what it's a percentage of.
- **Every claim number has a source.** Company numbers come from the facts table in `../design-system/brand/brand-guidelines.md`, word for word. A made-up number in a demo is labelled Sample.

## Money

- **Never on public pages:** no prices, rates, budgets, "from ₹X" or savings in money on the website, social posts or a public assistant. Scope, effort and time are fine ("a 4-week sprint").
- **Proposals and quotes** state the currency, what is included, whether tax (GST) is included and how long the price holds.
- **Indian amounts** in lakh and crore with Indian grouping: ₹4,50,000; ₹12.5 lakh; ₹5 crore+.
- **Other currencies:** the currency's symbol or code first (US$12,000; AED 45,000), with the INR amount beside it in quotes for clients outside India, plus the rate and its date.

## Dates and times

- **Dates:** "6 October 2026"; "6 Oct 2026" in tables and tight spaces. No ordinals ("6th") and no all-number dates in prose (06/10/2026 means different days in different countries).
- **Data and filenames:** ISO, "2026-10-06".
- **Days:** "Tue 27 Oct" in schedules.
- **Times:** 24-hour with the time zone when people are in more than one: "10:00 IST", "15:30 GMT".
- **Durations:** "30 minutes", "2 weeks"; "30 min" only in tight spaces.

## Units and symbols

- A space between a number and its unit: "16 px", "200 ms", "1920 × 1080", "3 MB". No space before %.
- The multiplication sign × for sizes, never the letter x.
- Abbreviations: spell out on first use unless every reader knows them (AI, CRM, API, PDF do; RACI, SLA, SSO don't).
- "For example" and "that is" in sentences; "e.g." and "i.e." only in tables.

## Lists

- Short items, all the same shape (all nouns, or all sentences starting with a verb).
- Lower case and no full stops for fragments; full stops when the items are sentences.
- Numbered only when order matters (steps, ranks); bullets otherwise.

## Links

- The link text says where it goes: "the brand guidelines", "Book a 30-minute call". Never "click here" or a bare URL in prose.
- Put the link on the words that matter, not on a whole sentence.
- External links in an interface open in a new tab and show ↗.

## People

- "They" for anyone whose pronouns you don't know.
- Write for readers in six countries: no idioms or sports metaphors that don't travel, no cultural in-jokes.
- Name people only with their permission, as they write their own name and title. If you don't know how someone's name and title print, ask.

---

Source: writing/review.md

# Review

The checks every piece of writing passes before it goes out. Workspaces run this as their audit step; people can run it by hand. If a check fails, fix the text and run all of them again.

## Automatic

```
node writing/lint.mjs <file>            # any text
node writing/lint.mjs <file> --public   # the website, social posts, a public assistant
```

| Check | Pass condition |
|---|---|
| Linter | 0 errors. Every warning read and either fixed or kept on purpose |

## By reading

| Check | Pass condition |
|---|---|
| One job | You can say in one sentence what the reader should know or do after reading |
| First line | The first line (or subject, or headline) carries the point on its own |
| Swap test | No sentence could be published unchanged by a competitor (see `no-slop.md`) |
| Facts | Every number, client and claim matches the facts table in `../design-system/brand/brand-guidelines.md` word for word, or names its source, or is labelled Sample |
| No invention | No made-up client, quote, testimonial, rating, award or result |
| Shapes | None of the shapes in `no-slop.md` ("Shapes to avoid"): read it out loud to hear them |
| One ask | One call to action, said once, saying exactly what happens |
| Channel | The length, structure and rules in the channel's file (`channels/`) |
| Mechanics | British spelling, sentence case, numbers, dates and money as in `mechanics.md` |
| Names | Softechinfra, people, titles and other companies spelled as they spell them |
| Money | No prices on public pages; proposals and quotes state currency, tax and validity |
| Honesty in demos | Made-up data labelled Sample, simulated actions labelled Demo mode |
| Accessibility | Images have alt text, links say where they go, video has captions |

## When you're editing someone else's draft

- Fix facts and slop without asking. Ask before changing the argument or the ask.
- Say what you changed and why in one line each.
- If a fact is missing, leave a visible gap (`[NUMBER: source needed]`) and ask. Never fill it.
