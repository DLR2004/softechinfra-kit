# Stage 02: Spec

Turn the script into a spec: what is seen in each beat, when, and the few moments that must land. A spec says what and when, never how: no code, no frame numbers, no CSS.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-script/output/` | The most recent script (full) | What to show |
| Motion | `video/motion-for-video.md` | "Principles", "Timing", "Transitions", "Screens", "Colour", "Safe areas" | The brand's motion rules |

## Process

1. Break the script into beats: one idea each, with approximate start and length.
2. For each beat, write what a muted viewer sees: the main visual, the words, what moves and what stays still.
3. Name the two or three key moments that must land (the accent switch, the logo turn) and why each matters.
4. Write the colour flow: the dominant ground per beat (cream, white or ink), so light and dark alternate with purpose.
5. List the assets each beat needs (screens, document pages, logo files) and where each comes from. Real screens come from `product-ui-kit/assets/screens/` or a capture of the product.
6. For each format beyond the first, note what changes in layout (stacked instead of side by side, larger type).
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The beat map and key moments | Approves the flow before anything is built |

## Audit

| Check | Pass condition |
|---|---|
| One idea per beat | No beat explains two things |
| Mute test | The visuals and words carry the story without sound |
| Key moments | Two or three, each with a reason |
| Contract purity | No code, frame numbers, CSS or component names |
| Assets | Every asset named, with its source, and real (no stock) |
| Honesty | Demo screens show their Sample labels |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Spec | `output/[slug]-spec.md` | Beat map table (beat, time, visual, words, motion, ground), key moments, assets, per-format notes |
