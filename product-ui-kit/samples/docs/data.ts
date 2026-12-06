// The sample help centre's page list. Kept apart from the pages themselves so the playground's routes can read it on
// the server. Every page, name and figure here is made up for the demo.
import type { DocsNavGroup } from "../../kit/docs/DocsShell";

export const DOCS_NAV: DocsNavGroup[] = [
  {
    group: "Start here",
    pages: [{ slug: "getting-started", title: "Getting started", href: "/docs/getting-started", excerpt: "The Today screen and your first morning at the desk", keywords: "today sign in first morning overview" }],
  },
  {
    group: "Using Softech Clinic",
    pages: [{ slug: "book-an-appointment", title: "Book an appointment", href: "/docs/book-an-appointment", excerpt: "Book a patient into a free slot from Today", keywords: "booking new appointment slot walk-in reminder keyboard" }],
  },
  {
    group: "Developers",
    pages: [{ slug: "appointments-api", title: "Appointments API", href: "/docs/appointments-api", excerpt: "List and create appointments from your own systems", keywords: "api endpoint json curl reference errors key" }],
  },
  {
    group: "What's new",
    pages: [{ slug: "release-notes", title: "Release notes", href: "/docs/release-notes", badge: "2.4", excerpt: "What changed, newest first", keywords: "changelog versions releases updates" }],
  },
];

export const DOC_SLUGS = DOCS_NAV.flatMap((g) => g.pages.map((p) => p.slug));
export const docTitle = (slug: string) => DOCS_NAV.flatMap((g) => g.pages).find((p) => p.slug === slug)?.title;

export const LIST_RESPONSE = `{
  "date": "2026-12-08",
  "count": 2,
  "appointments": [
    {
      "id": "apt_1042",
      "time": "2026-12-08T09:00:00",
      "minutes": 15,
      "patient": { "name": "Ana Pereira", "first_visit": false },
      "clinician": "dr-rao",
      "status": "booked"
    },
    {
      "id": "apt_1043",
      "time": "2026-12-08T09:15:00",
      "minutes": 30,
      "patient": { "name": "Kofi Mensah", "first_visit": true },
      "clinician": "dr-rao",
      "status": "waiting"
    }
  ]
}`;

export const CREATE_REQUEST = `{
  "patient_name": "Leila Haddad",
  "clinician": "dr-okafor",
  "time": "2026-12-08T11:30:00",
  "reason": "Follow-up on test results",
  "remind": true
}`;

export const CREATE_RESPONSE = `{
  "id": "apt_1061",
  "time": "2026-12-08T11:30:00",
  "minutes": 15,
  "patient": { "name": "Leila Haddad", "first_visit": false },
  "clinician": "dr-okafor",
  "status": "booked",
  "reminder": "2026-12-08T09:30:00"
}`;

export const LIST_REQUEST = `curl "https://api.example.com/v1/appointments?date=2026-12-08&clinician=dr-rao" \\
  -H "Authorization: Bearer $CLINIC_API_KEY"`;
