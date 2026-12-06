# Stage 03: Build

Build the demo in its own folder from the product UI kit, following the screens plan.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-screens/output/` | The most recent screens plan (full) | What to build |
| Parts | `product-ui-kit/docs/parts.md` | The parts the plan names | Props |
| Nearest sample | `product-ui-kit/samples/[name]/` | Full source | The pattern to copy |
| Kit setup | `product-ui-kit/README.md` | The five steps | How to start a demo |

## Process

1. Create the demo's own folder **outside this repo** (for example `../[client]-demo/`). Copy in `product-ui-kit/` as the README's five steps describe. Never build a client demo inside the kit.
2. Wrap the app in `DemoFrame` with the product name, the client as you'd say it, the accent and the tours.
3. Build each screen from the plan, starting from the nearest sample's code. Data goes in one `data.ts`.
4. Put `SampleTag`, `DemoTag` and `TheirDataTag` where the honesty plan says. Simulated actions use `toast(…, { demo: true })`.
5. Run the dev server and click through every job yourself.
6. Write the build note and save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The first screen running, with a screenshot | Whether the look and density are right before the rest |

## Audit

| Check | Pass condition |
|---|---|
| Builds | `npm run build` and `npm run typecheck` pass |
| Honesty | Every made-up figure, name and record shows Sample; simulated actions say Demo mode |
| No invented proof | No reviews, ratings, testimonials or client logos that aren't real and approved |
| Client data | Only in the demo's folder |
| One primary action | Per screen |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| The demo | Its own folder, outside this repo | A Next.js app built from the kit |
| Build note | `output/[slug]-build.md` | Folder path, how to run it, the screens and their routes, open issues |
