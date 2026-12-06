# Templates

| File | Size | Use |
|---|---|---|
| `share-image.png` | 1200 × 630 | The default image when a softechinfra.com link is shared (Open Graph, X, WhatsApp, Slack, LinkedIn posts) |
| `share-image.html` | 1200 × 630 | The source: change the title and line to make a page-specific share image |
| `linkedin-banner.png` | 1584 × 396 | Banner for **personal** LinkedIn profiles; the left side stays quiet for the profile picture |
| `linkedin-banner.html` | 1584 × 396 | The source |
| `linkedin-cover.html` | 1512 × 256 | The **company Page** cover (LinkedIn's Page size, Oct 2026); the bottom-left quarter stays empty for the Page logo. The 400 × 400 Page logo comes from `social-avatar.svg` |
| `social-avatar-1024.png` | 1024 × 1024 | Profile picture everywhere (LinkedIn, X, Google Business Profile, WhatsApp Business); platforms crop it to a circle |
| `social-avatar.svg` | vector | The source |
| `email-signature.html` | | A signature for Gmail and Outlook: open in a browser, select all, copy, paste into the signature settings |
| `email/softechinfra-email.html` | 600 wide | One-to-one emails (enquiry replies, proposals, follow-ups): a letter in a quiet branded frame with the signature built in |
| `email/preview.png` | | What the email template looks like |
| `video-background/softechinfra-call-dark.png`, `-light.png`, `-green.png` | 1920 × 1080 | Virtual backgrounds for Teams, Zoom and Google Meet |
| `video-background/softechinfra-call-*-mirrored.png` | 1920 × 1080 | The same, flipped left to right. Only for an app that shows other people your mirrored view (see Mirroring below) |
| `video-background/video-background.html` | 1920 × 1080 | The source |
| `logo-poster.png` | 2160 × 2700 (4:5) | A feed poster that shares the logo: the mark over its construction, "Two quarters, one turn.", the full logo. For LinkedIn, Instagram and WhatsApp |
| `logo-poster.html` | 1080 × 1350 | The source |

## Making a new share image

1. Open `share-image.html` in a text editor and change the `<h1>` (up to about 50 characters) and the line under it.
2. Open it in Chrome, set the window to 1200 × 630 (DevTools device toolbar), and take a screenshot.

## Writing an email with the template

1. **Copy the file.** Copy `email/softechinfra-email.html` and replace the `{{PLACEHOLDERS}}`. Keep only the blocks you need; each is marked in the file: paragraph, panel list, list and button.
2. **Write like a person.** Use short paragraphs and plain words, with no em dashes and no hype. Make one ask and say it once, with one button.
3. **Paste it into the mail app.** Open the file in Chrome, select all and copy, then paste into the Gmail or Outlook message. For a reply, use "Reply all".
4. **Test it first.** Send it to yourself and check it on a phone.

The colours, type sizes and logo rules are in the comment at the top of the file. Gmail shows Arial instead of Host Grotesk; Apple Mail shows Host Grotesk.

## Video-call backgrounds

Pick the one that suits your room: dark for most calls, light for bright rooms, green for brand-led sales calls.

- **Teams:** before or during a call, open Video effects (Background filters) → Add new → choose the PNG.
- **Zoom:** Settings → Background & Effects → Virtual Backgrounds → + → Add image.
- **Google Meet:** Apply visual effects → Backgrounds → + → upload.

**Layout:** the middle and lower half stay calm, because you sit there. The logo sits top left, inside a safe margin, because apps crop the edges in some layouts.

**Mirroring:** in your own preview the logo may look reversed, because apps mirror your self-view. Other people see it the right way round. In Teams you can switch off "Mirror my video". To check, join the call from your phone and look at your own tile there. Use a `-mirrored` file only if the logo reads backwards on the phone too.
