# Diagrams

Flows, architectures, timelines and sequences in our documents. Mermaid is the default: it lives as text next to the words, any agent can write it, and GitHub, most docs tools and the claude.ai artifacts render it.

## When to draw

Draw when the reader needs to see **parts and how they connect** (architecture), **an order with branches** (a flow), **who talks to whom over time** (a sequence) or **when things happen** (a timeline). If a numbered list says it, use the list.

## Rules

1. **One idea per diagram.** Its caption says what that idea is.
2. **Up to about 12 boxes.** More means two diagrams.
3. **Left to right** for flows and architectures; top to bottom only for hierarchies.
4. **Label boxes with nouns** ("Booking service") and **arrows with verbs** ("sends reminder").
5. **Neutral by default.** Evergreen marks the one path or part the reader should look at. Status colours only for real states (failed, waiting).
6. **No icons, shadows or 3D** inside diagrams. Words do the work.
7. **Alt text** that says what the diagram shows, in one or two sentences.

## The brand theme

Put this at the top of any Mermaid diagram. It sets Host Grotesk, the brand's warm neutrals (as in the A4 documents) and Evergreen.

```
%%{init: {"theme": "base", "themeVariables": {
  "fontFamily": "Host Grotesk, Inter, Arial, sans-serif",
  "fontSize": "14px",
  "primaryColor": "#FFFFFF",
  "primaryBorderColor": "#CFCAC0",
  "primaryTextColor": "#121317",
  "lineColor": "#6A6D74",
  "secondaryColor": "#F6F5F1",
  "tertiaryColor": "#FFFFFF",
  "clusterBkg": "#F6F5F1",
  "clusterBorder": "#E6E3DC",
  "noteBkgColor": "#E3F2EA",
  "noteBorderColor": "#0F7B55",
  "noteTextColor": "#121317",
  "edgeLabelBackground": "#FFFFFF"
}}}%%
```

To highlight the one path or part, give it the `focus` class:

```
classDef focus fill:#E3F2EA,stroke:#0F7B55,stroke-width:1.5px,color:#121317;
```

## Example: a flow

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Host Grotesk, Inter, Arial, sans-serif", "primaryColor": "#FFFFFF", "primaryBorderColor": "#CFCAC0", "primaryTextColor": "#121317", "lineColor": "#6A6D74", "clusterBkg": "#F6F5F1", "clusterBorder": "#E6E3DC", "edgeLabelBackground": "#FFFFFF"}}}%%
flowchart LR
  A[Patient calls] -->|front desk books| B[Appointment]
  B -->|day before| C[Reminder sent]
  C --> D{Confirmed?}
  D -->|yes| E[Visit]
  D -->|no| F[Slot released]
  classDef focus fill:#E3F2EA,stroke:#0F7B55,stroke-width:1.5px,color:#121317;
  class C,D focus
```

Caption: *A booking is confirmed or released the day before.* (Sample flow.)

## Exporting

- For a PDF or slide, export SVG (Mermaid CLI `mmdc -i in.mmd -o out.svg`, or copy from the renderer) and place it as a figure with a caption.
- Keep the `.mmd` source next to the export, so the next person can edit it.
- On dark slides, use ink `#121317` as the background, white text, arrows in white at 45% and mint `#8FDDB5` instead of Evergreen for the highlight.
