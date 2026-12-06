# Demo

From a client or an industry to a clickable product demo built with the product UI kit: a few real-feeling screens, honest about what is sample data, ready to show on a call or leave with the client.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | Who the demo is for, the jobs it must show, the accent and the honesty plan | The request, the kit README | `output/[slug]-brief.md` |
| `stages/02-screens/` | The screen list, each screen's job, its data and its tour step | The brief, the samples | `output/[slug]-screens.md` |
| `stages/03-build/` | Builds the demo in its own folder from the kit | The screens plan, the kit | The demo app (its own folder) and `output/[slug]-build.md` |
| `stages/04-check/` | Checks it at 390, 768 and 1440 px, keyboard only, and for honesty | The running demo | `output/[slug]-check.md` and screenshots |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `product-ui-kit/README.md` ("Brand or kit", "Honest demos"), the facts table | `product-ui-kit/kit/` source, `writing/channels/` except `product-ui.md` |
| 02 screens | The brief, `product-ui-kit/README.md` (the parts table), the nearest sample in `product-ui-kit/samples/` | `documentation/`, `video/` |
| 03 build | The screens plan, `product-ui-kit/docs/parts.md`, the nearest sample's source, `writing/channels/product-ui.md` | `design-system/` beyond the logo |
| 04 check | The running demo, the brief's honesty plan | Templates |

## Rules that never bend

- Every made-up figure, name and record carries a **Sample** label; simulated actions say **Demo mode**; real client data shows **Their data** with its source.
- No invented proof: no fake reviews, ratings, testimonials, client logos or "people viewing" counters.
- The client's name, colours and data live in the demo's own folder, never in this kit.
- The client's own product or brand is never restyled with ours: the accent setting is for demos we make.
