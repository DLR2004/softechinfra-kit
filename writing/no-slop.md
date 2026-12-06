<!-- lint:ignore-file -->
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

<!-- lint:avoid col=1 level=error -->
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

<!-- lint:avoid col=1 level=error -->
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

<!-- lint:avoid col=1 level=warning -->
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
