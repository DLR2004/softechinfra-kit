# Stage 02: Screens

Plan every screen: its job, its parts, its data and the tour step that shows it. A spec, not code.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | Audience, jobs, honesty plan |
| Kit | `product-ui-kit/README.md` | The parts table | What each screen can be made of |
| Nearest sample | `product-ui-kit/samples/[clinic, logistics, school or docs]/` | The sample's main screen file and `data.ts` | A proven pattern to start from |
| Product words | `writing/channels/product-ui.md` | "Patterns" | Labels, empty states, errors |

## Process

1. Pick the nearest sample: clinic (desktop, forms and sheets), logistics (dense table, filters, drawer), school (phone first, bottom tabs), docs (help centre).
2. List the screens, at most five for a first demo. For each: its job, the parts it uses, its one primary action.
3. For each screen, describe its data: how many rows, which fields, realistic but clearly made up, every figure consistent across screens (a total on one screen matches the list on another).
4. Write the guided tour: one step per job, with the target and two short sentences.
5. Write the words: titles, buttons, empty states, errors, toasts.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 2 | The screen list with jobs | Adds, cuts or reorders screens |

## Audit

| Check | Pass condition |
|---|---|
| One job per screen | Each screen has one job and one primary action |
| Data | Consistent across screens; made-up names can't be mistaken for real people |
| Honesty | Every made-up figure is marked Sample in the plan |
| Words | Buttons say what they do; every empty state and error has a next step |
| Phone | Each screen says how it works at 390 px |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Screens plan | `output/[slug]-screens.md` | Per screen: job, parts, primary action, data, words, phone notes; then the tour |
