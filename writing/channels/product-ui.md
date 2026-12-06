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
