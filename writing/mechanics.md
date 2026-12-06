<!-- lint:ignore-file -->
# Mechanics

Spelling, numbers, money, dates and the other small things that make text look looked-after. The voice itself is in `../design-system/brand/voice-and-copy.md`; this file is the house style under it.

## Spelling

British English everywhere, including for clients in the US. `lint.mjs` flags the American forms in the second column (and their -s, -ed, -ing and -ation forms). Code, URLs and product names keep their own spelling.

<!-- lint:avoid col=2 level=error -->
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
