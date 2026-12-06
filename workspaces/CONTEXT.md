# Workspaces

Staged pipelines for the jobs we repeat: writing, documents, video, product demos and design. Each workspace is a row of numbered stages. Each stage reads a few named files, does one job, and writes its result to its own `output/` folder, where a person can read and edit it before the next stage runs. This is the Interpretable Context Methodology (ICM); see the credit in `../README.md`.

## Pick a workspace

| You want | Workspace | Stages |
|---|---|---|
| A post, email, page, article, case study or product copy | `write/CONTEXT.md` | brief, draft, review |
| A proposal, guide, release notes, SOP, handover or any document | `document/CONTEXT.md` | outline, draft, layout, check |
| A product video, explainer or social clip | `video/CONTEXT.md` | script, spec, build, render |
| A clickable product demo for a client or an industry | `demo/CONTEXT.md` | brief, screens, build, check |
| A social image, banner, poster, slide or one-pager visual | `design/CONTEXT.md` | brief, concepts, build, check |

## How to run a stage

1. Read the workspace's `CONTEXT.md`, then the stage's `CONTEXT.md`.
2. Load only the files in the stage's **Inputs** table, only the sections named.
3. Follow the **Process**. Stop at each **Checkpoint** and wait for the person.
4. Run the **Audit**. Fix anything that fails before writing.
5. Write to the stage's `output/` as `[slug]-[artifact].md` (or the format the stage names).

The next stage reads the previous stage's `output/`. If a person edited that file, their edit wins.

## Conventions

- **Paths** in Inputs tables start from the repo root, except `output/` and `../NN-stage/output/`, which are relative to the stage folder.
- **Slugs** are lower case with hyphens: `clinic-launch-post`.
- **Outputs are working files.** They stay out of git (`.gitignore`), except each folder's `.gitkeep`.
- **Docs over outputs.** Learn how to do a stage from its references, never from an older output.
- **The kit is already set up.** There is no `setup` step: the brand, voice and rules are in the repo.

## Triggers

| Say | The agent |
|---|---|
| `status` | Lists every workspace's stages as COMPLETE (its `output/` has files besides `.gitkeep`) or PENDING, with the file names |
| `next` | Runs the first PENDING stage of the workspace you are in |
| `reset [workspace]` | Moves that workspace's outputs to an `_archive/` folder with today's date (never deletes) |
