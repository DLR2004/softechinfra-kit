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
