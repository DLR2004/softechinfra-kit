# LinkedIn

Posts on the Softechinfra company Page, and the lines the team adds when they reshare from their own profiles.

## Rules

- **No client stories** and **no posts about TalkCaptain or TalkDrill.** Write about who we are, how we work, what we build and what we have learned.
- **No numbers** beyond the company facts in `../../design-system/brand/brand-guidelines.md` (2017, six countries, 12+ industries).
- **No prices**, no "DM me", no engagement bait (`Agree?`, `Comment YES`).

## Shape

1. **First line:** the whole point in under 12 words. It's all most people see before "…see more".
2. **Body:** two to four short paragraphs of two or three sentences each. Not one sentence per line.
3. **The ask:** one, at the end. Usually "Book a 30-minute call: softechinfra.com/contact".
4. **Hashtags:** three, on their own last line: `#Softechinfra` plus two that say what the post is about.

Length: 40 to 150 words. A post that needs more is an article.

## Images and video

- 4:5 portrait (1080 × 1350, rendered at 2160 × 2700) for single images; a PDF for swipeable slides; 16:9, 1:1 or 4:5 for video.
- Sources and sizes: `../../design-system/templates/README.md` and `../../video/README.md`.
- The image carries one idea in large type and leaves the detail to the caption.
- Alt text on every image: what it shows, in one sentence.

## Voice

The company talking to a person: first person plural ("we"), warm, calm, specific. A founder's reshare can be first person singular and more personal, but the same rules apply.

## Template

```
[The point, in one line.]

[What it means for the reader, or what happened. Two or three sentences.]

[One more paragraph if it earns its place.]

[The one ask.]

#Softechinfra #[Topic] #[Topic]
```

## Example (a post from the first batch, Oct 2026)

```
Who will actually build this? It's a fair question to ask any software company.

At Softechinfra, the people who design your solution are the same people who build it and support it after launch. Nothing is handed from a sales team to an agency to a freelancer.

We start with a short first sprint, so you see working software early. Then we stay for years.

#Softechinfra #SoftwareDevelopment #ProductDevelopment
```

Why it works: the opening question is one buyers ask, the answer is a fact about how we work, and there is no claim we can't back.

## Before posting

- `node writing/lint.mjs post.md --public` shows no errors.
- The first line works on its own.
- Every number is in the facts table.
- Images have alt text; video has captions burned in or uploaded.
