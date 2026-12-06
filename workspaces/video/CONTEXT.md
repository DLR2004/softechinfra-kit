# Video

From an idea to a finished MP4 in the brand: a product clip, an explainer, a social video or a title sequence. Built as an HTML composition and rendered frame by frame with `video/render.mjs`.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-script/` | The one thing, the viewer, the length, and the script table | The request, the video script guide | `output/[slug]-script.md` |
| `stages/02-spec/` | Beat by beat: what is seen, when, and which moments must land | The script, motion for video | `output/[slug]-spec.md` |
| `stages/03-build/` | The composition, from the nearest template | The spec, the video README, the template | `output/[slug].html` |
| `stages/04-render/` | Renders each size, checks a contact sheet, makes poster and preview | The composition | `output/[slug]-[size].mp4` and checks |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 script | `writing/channels/video-script.md`, `writing/no-slop.md`, the facts table | `video/` code, `motion-for-video.md` |
| 02 spec | The script, `video/motion-for-video.md` | `video/render.mjs`, `video/compositions/` |
| 03 build | The spec, `video/README.md` ("Making a new composition", "Templates"), `video/compositions/brand.css`, the nearest composition | `writing/`, the script's background |
| 04 render | The composition, `video/README.md` ("Render options", "Platform sizes"), `video/motion-for-video.md` ("Before you export") | The spec's reasoning |

## Short jobs

New words on an existing template (a title card, a lower third, an end card, a caption) don't need four stages: copy the template's JSON from `video/params/`, change the words, and render it (`video/README.md`, "Templates").

## Rules that never bend

- Sound off first: the on-screen words tell the whole story.
- Demo screens keep their Sample labels. No invented numbers, clients, quotes or results.
- No voice that pretends to be a person, no stock footage, no music without a licence on file.
