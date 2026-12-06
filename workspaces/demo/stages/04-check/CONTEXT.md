# Stage 04: Check

Check the running demo the way the client will meet it: on a phone, a tablet and a laptop, with the keyboard, and with an eye for anything that looks like a claim.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | The build note | Where the demo is and how to run it |
| Brief | `../01-brief/output/` | "Honesty plan", "Not shown" | What must and mustn't appear |
| Kit | `product-ui-kit/README.md` | The check step and the taste rules | The kit's own bar |

## Process

1. Run the demo. Open every route at 390, 768 and 1440 px wide.
2. At each width: no sideways scroll, nothing clipped or overlapping, no console errors, tap targets at least 44 px on phones.
3. Walk every job with the keyboard only (Tab, Enter, Escape). Focus is always visible.
4. Run the guided tour start to finish. Reset the demo and check it resets fully.
5. Read every screen for honesty: every made-up thing labelled, nothing in "Not shown" visible, no invented proof.
6. Switch the accent in Demo controls and check the contrast warning is clear.
7. Save screenshots of each screen at 390 and 1440 px, and write the record.

## Audit

| Check | Pass condition |
|---|---|
| Widths | All routes clean at 390, 768 and 1440 px |
| Console | No errors |
| Keyboard | Every job can be done without a mouse |
| Tour and reset | The tour completes; reset clears all demo state |
| Honesty | Every made-up figure labelled; nothing from "Not shown" |
| Accent | Text on the accent passes 4.5:1, or the warning is shown and accepted |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail and a note |
| Screenshots | `output/[slug]-[screen]-[width].png` | One per screen at 390 and 1440 px |
