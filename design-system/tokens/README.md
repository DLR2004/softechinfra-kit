# Tokens

The values every design and every build uses. All three files come from one table, so they always agree.

| File | For |
|---|---|
| `tokens.json` | Design tools and token pipelines (W3C Design Tokens format: Tokens Studio for Figma, Style Dictionary) |
| `tokens.css` | Any website: `<link rel="stylesheet" href="tokens.css">`, then `var(--color-primary)`, `var(--radius-card)`, `var(--motion-ease-out)` |
| `tailwind.preset.js` | Tailwind projects: `presets: [require('./tailwind.preset.js')]`, then `bg-primary`, `text-ink`, `rounded-card`, `ease-out` |

The groups are colour (scales, roles, dark), font (families, weights), type (the scale), space, radius, shadow, motion, layout and breakpoints. What each one is for is in the guides: [colour](../color/color.md), [typography](../typography/typography.md), [layout](../layout/layout.md), [motion](../motion/motion.md).

The live site maps the same values into its Tailwind config (`tailwind.config.ts` in the site repo), where older colour names like `blue` and `gray` resolve to Evergreen and the warm neutrals.
