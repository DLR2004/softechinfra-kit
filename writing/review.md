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
