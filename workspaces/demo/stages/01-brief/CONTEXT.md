# Stage 01: Brief

Settle who the demo is for, which jobs it must show, how it will be shown, and how it stays honest.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request, and anything about the client (their site, their process, their colour) | Full | The content |
| Kit | `product-ui-kit/README.md` | The opening sections and the honest-demo rules | What the kit does and its rules |
| Facts | `design-system/brand/brand-guidelines.md` | "Facts we can state" | What we may say about ourselves in the demo bar or tour |

## Process

1. Name the audience: the client (by name, as they write it) or an industry ("a sample clinic").
2. Name two or three **jobs** the demo must show, as the user's verbs ("book a visit", "resolve a late delivery").
3. Name who presents it: our team on a call (presenter tools on), or the client alone (`internal={false}`).
4. Pick the accent: Evergreen, or the client's colour if they have one. Note its contrast result from Demo controls.
5. Write the honesty plan: what is Sample, what is Demo mode, what (if anything) is Their data, with its source.
6. List what the demo must not show (prices, other clients, anything not yet built).
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 2 | The audience and the jobs | Confirms the jobs before screens are planned |

## Audit

| Check | Pass condition |
|---|---|
| Jobs | Two or three, each a user's verb, each something the product does |
| Accent | Named, with its contrast checked |
| Honesty plan | Every kind of data on screen is classed Sample, Demo mode or Their data |
| Client data | Stays in the demo's folder; nothing of theirs is added to the kit |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | Audience, Jobs, Presenter, Accent, Honesty plan, Not shown |
