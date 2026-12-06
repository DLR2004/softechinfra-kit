"use client";
// Sample 4: the clinic sample's help centre. Four kinds of docs page on the docs parts: a getting-started overview
// with an annotated screenshot, a how-to with steps, an API reference and release notes. The product, the API and
// every name, time and figure are made up, and say so.
import type { MouseEvent, ReactNode } from "react";
import { ArrowLeft, BookOpen, CalendarPlus, Code2, Rocket, Search } from "lucide-react";
import {
  AssistantPanel, ButtonLink, Callout, ChangelogEntry, CodeBlock, DemoFrame, DocsHeader, DocsShell, Endpoint, Figure,
  Heading, Kbd, ParamTable, Prose, SampleNote, SampleTag, Step, Steps, openDocSearch, type Tour,
} from "../../kit";
import { CREATE_REQUEST, CREATE_RESPONSE, DOCS_NAV, DOC_SLUGS, LIST_REQUEST, LIST_RESPONSE } from "./data";

export const HELP_TOURS: Tour[] = [
  {
    id: "help",
    title: "Find an answer",
    line: "Search the help centre, follow a how-to and read a reference page.",
    minutes: 2,
    steps: [
      { path: "/docs/getting-started", target: '[data-tour="docs-search"]', title: "Search from anywhere", body: "Press ⌘ K on a Mac or Ctrl K elsewhere, or select the search box. It looks through every page's title and summary." },
      { path: "/docs/book-an-appointment", target: '[data-tour="docs-steps"]', title: "Steps in the order you do them", body: "One action per step, with what you should see after it. The keyboard table below covers the same job without a mouse." },
      { path: "/docs/appointments-api", target: '[data-tour="docs-endpoint"]', title: "Reference pages for developers", body: "Each endpoint shows its address, its parameters and a request and response. This API is a sample: it doesn't exist." },
    ],
  },
];

export const HELP_ICON = BookOpen;
const API = "https://api.example.com";

export default function HelpCentre({ navigate, pathname }: { navigate?: (p: string) => void; pathname?: string }) {
  const asked = pathname?.split("/")[2];
  const slug = asked && DOC_SLUGS.includes(asked) ? asked : "getting-started";
  const open = (s: string) => navigate?.(`/docs/${s}`);
  /** An in-page link: a real href, taken over by the router on a plain click */
  const L = ({ to, children }: { to: string; children: ReactNode }) => (
    <a
      href={to.startsWith("/") ? to : `/docs/${to}`}
      onClick={(e: MouseEvent) => {
        if (!navigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to.startsWith("/") ? to : `/docs/${to}`);
      }}
    >
      {children}
    </a>
  );
  const back = (e: MouseEvent) => {
    if (!navigate || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    navigate("/clinic");
  };

  return (
    <DemoFrame
      product="Softech Clinic"
      client="a sample clinic"
      note="the help centre's pages, names and figures are samples"
      tours={HELP_TOURS}
      pathname={pathname}
      navigate={navigate}
      jumps={[
        {
          title: "Help centre",
          items: [
            { label: "Search the help centre", icon: Search, onSelect: () => openDocSearch() },
            { label: "A how-to page", icon: CalendarPlus, onSelect: () => open("book-an-appointment") },
            { label: "An API reference page", icon: Code2, onSelect: () => open("appointments-api") },
            { label: "Release notes", icon: Rocket, onSelect: () => open("release-notes") },
          ],
        },
      ]}
    >
      <DocsShell
        product="Softech Clinic"
        section="Help centre"
        nav={DOCS_NAV}
        current={slug}
        onNavigate={open}
        updated="2 Dec 2026"
        actions={
          <>
            <span className="hidden sm:block"><ButtonLink href="/clinic" onClick={back} size="sm" variant="secondary" icon={<ArrowLeft size={14} />}>Back to the app</ButtonLink></span>
            <span className="sm:hidden"><ButtonLink href="/clinic" onClick={back} variant="secondary" icon={<ArrowLeft size={16} />} label="Back to the app" /></span>
          </>
        }
        sidebarFooter={<SampleNote>A sample help centre: the product, its API and every name, time and figure are made up for this demo.</SampleNote>}
      >
        {slug === "getting-started" && <GettingStarted L={L} />}
        {slug === "book-an-appointment" && <BookAppointment L={L} />}
        {slug === "appointments-api" && <AppointmentsApi />}
        {slug === "release-notes" && <ReleaseNotes />}
      </DocsShell>

      <AssistantPanel
        name="Help centre assistant"
        line="AI · sample replies in this demo"
        intro="Ask how to do something at the desk, in your own words."
        launcher={{ label: "Ask the help centre", line: "Answers from these pages", compact: true }}
        examples={[
          { icon: CalendarPlus, title: "Book a walk-in", prompt: "How do I book someone who just walked in?" },
          { icon: Code2, title: "Use the API", prompt: "How do I create an appointment from our website?" },
        ]}
        footnote="Replies in this demo are scripted samples, written from the pages of this help centre."
        reply={(q) =>
          /api|website|code|endpoint/i.test(q)
            ? { text: "Send a POST to /v1/appointments with the patient's name, the clinician and a free time. The Appointments API page has the fields and an example. That API is a sample in this demo.", chips: ["How do I book someone who just walked in?"] }
            : { text: "Select New appointment on Today, add their name, then pick the clinician and one of their free slots. Book an appointment has every step, and Enter books it from the name field.", chips: ["How do I create an appointment from our website?"] }
        }
      />
    </DemoFrame>
  );
}

type LinkPart = (p: { to: string; children: ReactNode }) => ReactNode;

function GettingStarted({ L }: { L: LinkPart }) {
  return (
    <>
      <DocsHeader title="Getting started" lead="Softech Clinic runs a clinic's front desk: today's appointments, who's waiting, checking people in and booking new visits. This page takes you through a first morning." meta="3 min read" />
      <Prose>
        <Callout tone="note" title="A sample help centre">This help centre belongs to a demo. Softech Clinic is a placeholder name, and every person, time and figure on these pages is made up.</Callout>

        <Heading>What you see first</Heading>
        <p>Today opens when you sign in. It answers the front desk&apos;s three questions at a glance: how the morning is going, who is where, and who comes next.</p>
        <Figure
          src="/screens/clinic-1440.png"
          alt="The Today screen: four figures across the top, each clinician's morning as a timeline, and today's appointments in a list"
          url="app.example.com/today"
          sample
          caption="Today, on a desktop."
          width={1440}
          height={900}
          markers={[
            { x: 19.3, y: 26.2, label: "The morning at a glance: booked, arrived, waiting and missed" },
            { x: 86, y: 21.4, label: "New appointment, the one main action" },
            { x: 19.3, y: 46.8, label: "Who's where: each clinician's morning, with now marked" },
            { x: 19.3, y: 82.2, label: "Today's appointments, in time order" },
          ]}
        />

        <Heading>Your first morning</Heading>
        <Steps>
          <Step title="Sign in at the front desk" result="Today opens on this morning's appointments.">
            Use the account the clinic gave you. Front desk accounts see every clinician&apos;s day; a doctor&apos;s account shows only their own patients.
          </Step>
          <Step title="Look at the waiting room">The Waiting room card lists who has arrived and how long each person has waited, longest first.</Step>
          <Step title="Check people in as they arrive" result="The patient moves to Waiting, where their clinician can see them.">
            <p>Open the patient from Today&apos;s list and select <strong>Check in</strong>.</p>
          </Step>
          <Step title="Book walk-ins and calls">
            <p>Select <strong>New appointment</strong>. The form offers free slots only, so nobody is double-booked. <L to="book-an-appointment">Book an appointment</L> has the details.</p>
          </Step>
        </Steps>

        <Heading>Where to go next</Heading>
        <ul>
          <li><L to="book-an-appointment">Book an appointment</L>: the booking form, step by step</li>
          <li><L to="appointments-api">Appointments API</L>: read and create appointments from your own systems</li>
          <li><L to="release-notes">Release notes</L>: what changed recently</li>
        </ul>
      </Prose>
    </>
  );
}

function BookAppointment({ L }: { L: LinkPart }) {
  return (
    <>
      <DocsHeader title="Book an appointment" lead="Book a patient into a free slot without leaving Today. You need their name; everything else has a sensible default." meta="2 min read" />
      <Prose>
        <Heading>Before you start</Heading>
        <p>Have these to hand:</p>
        <ul>
          <li>The patient&apos;s first and last name</li>
          <li>Who they want to see, if they asked for someone</li>
          <li>A few words on why they&apos;re coming, if they offered them</li>
        </ul>
        <Callout tone="tip">
          <p>Free slots show as gaps in each clinician&apos;s lane under <strong>Who&apos;s where</strong> on <L to="getting-started">Today</L>. Spot one there, then book it.</p>
        </Callout>

        <Heading>Book it</Heading>
        <div data-docs-block data-tour="docs-steps">
          <Steps>
            <Step title="Select New appointment" result="The booking form opens.">It&apos;s the main button at the top of Today.</Step>
            <Step title="Add the patient's name">Type their first and last name. It&apos;s the only field you have to fill in.</Step>
            <Step title="Choose who and when">
              <p>Pick the clinician under <strong>With</strong>, then a time under <strong>Time</strong>. The time list shows only that clinician&apos;s free slots.</p>
            </Step>
            <Step title="Add a reason and set the reminder">
              <p>The reason is optional and goes to the clinician. <strong>Send a reminder</strong> is on unless you turn it off: the patient gets a text 2 hours before. Tick <strong>First visit</strong> to add 15 minutes for registration.</p>
            </Step>
            <Step title="Book it" result="A confirmation shows at the bottom of the screen, and the patient joins Today's list as Booked.">
              <p>Select <strong>Book it</strong>, or press <Kbd>Enter</Kbd> while you&apos;re in the name field.</p>
            </Step>
          </Steps>
        </div>
        <Callout tone="warning" title="If the name is missing">The form says so under the field and keeps everything else you entered. Nothing is booked until you select Book it again.</Callout>

        <Heading>With the keyboard</Heading>
        <p>The whole form works without a mouse.</p>
        <table>
          <thead>
            <tr><th scope="col">Press</th><th scope="col">To</th></tr>
          </thead>
          <tbody>
            <tr><td><Kbd>Tab</Kbd></td><td>Move to the next field</td></tr>
            <tr><td><Kbd keys={["Shift", "Tab"]} /></td><td>Move back a field</td></tr>
            <tr><td><Kbd>Enter</Kbd></td><td>Book it, from the name field</td></tr>
            <tr><td><Kbd>Esc</Kbd></td><td>Close the form without booking</td></tr>
          </tbody>
        </table>

        <Heading>Change or cancel a booking</Heading>
        <p>Changing and cancelling aren&apos;t part of this sample. In a clinic&apos;s own system they sit on the appointment itself: open it from Today&apos;s list.</p>
      </Prose>
    </>
  );
}

function AppointmentsApi() {
  return (
    <>
      <DocsHeader title="Appointments API" chip={<SampleTag />} lead="Read and create appointments from your own systems, such as a booking page on your website or a reminder service." meta="Reference · 4 min read" />
      <Prose>
        <Callout tone="note" title="This API is a sample">Softech Clinic is a demo, so these endpoints don&apos;t exist. The page shows how a reference page reads, with made-up data.</Callout>

        <Heading>Before you call it</Heading>
        <p>Every request goes to <code>{API}</code> and carries your key in the <code>Authorization</code> header. Requests and responses are JSON. Times are the clinic&apos;s local time, written in ISO 8601.</p>
        <Callout tone="danger" title="Keep your key on your server">A key can read every patient&apos;s appointments. Never put it in a web page, an app or a shared document. If one leaks, ask the clinic to replace it straight away.</Callout>

        <Heading>List appointments</Heading>
        <div data-docs-block data-tour="docs-endpoint"><Endpoint method="GET" path="/v1/appointments" base={API} /></div>
        <p>Returns one day&apos;s appointments in time order.</p>
        <ParamTable
          title="Query parameters"
          params={[
            { name: "date", type: "string", description: <>The day, as <code>YYYY-MM-DD</code>.</>, default: "today" },
            { name: "clinician", type: "string", description: <>Only this clinician&apos;s appointments, by id, such as <code>dr-rao</code>.</> },
            { name: "status", type: "enum", description: <>One of <code>booked</code>, <code>waiting</code>, <code>with</code>, <code>done</code>, <code>late</code> or <code>no-show</code>.</> },
          ]}
        />
        <Heading level={3} id="list-request">Request</Heading>
        <CodeBlock lang="bash" code={LIST_REQUEST} />
        <Heading level={3} id="list-response">Response</Heading>
        <CodeBlock filename="200 OK" lang="json" sample highlight="5-12" code={LIST_RESPONSE} caption="A sample response: the patients and times are made up." />

        <Heading>Create an appointment</Heading>
        <Endpoint method="POST" path="/v1/appointments" base={API} />
        <p>Books a patient into a free slot. If someone took the slot first, nothing is booked and you get a <code>409</code>.</p>
        <ParamTable
          title="Body"
          params={[
            { name: "patient_name", type: "string", required: true, description: "First and last name." },
            { name: "clinician", type: "string", required: true, description: "The clinician's id." },
            { name: "time", type: "string", required: true, description: "The start, in ISO 8601. It must be one of the clinician's free slots." },
            { name: "reason", type: "string", description: "A few words for the clinician." },
            { name: "first_visit", type: "boolean", description: "Adds 15 minutes for registration.", default: "false" },
            { name: "remind", type: "boolean", description: "Sends the patient a text 2 hours before.", default: "true" },
          ]}
        />
        <Heading level={3} id="create-request">Request</Heading>
        <CodeBlock filename="request.json" lang="json" sample code={CREATE_REQUEST} />
        <Heading level={3} id="create-response">Response</Heading>
        <CodeBlock filename="201 Created" lang="json" sample highlight={[2, 8]} code={CREATE_RESPONSE} caption="The new appointment, with its id and when the reminder goes." />

        <Heading>Errors</Heading>
        <p>An error returns a status code and a JSON body whose <code>message</code> is written for a person.</p>
        <table>
          <thead>
            <tr><th scope="col">Status</th><th scope="col">When</th><th scope="col">What to do</th></tr>
          </thead>
          <tbody>
            <tr><td><code>400</code></td><td>A field is missing or malformed</td><td>Fix the field the message names</td></tr>
            <tr><td><code>401</code></td><td>The key is missing or wrong</td><td>Check the Authorization header</td></tr>
            <tr><td><code>409</code></td><td>The slot went before your request arrived</td><td>List the day again and pick another time</td></tr>
          </tbody>
        </table>
      </Prose>
    </>
  );
}

function ReleaseNotes() {
  return (
    <>
      <DocsHeader title="Release notes" chip={<SampleTag />} lead="What changed in Softech Clinic, newest first, in the words you'd use at the desk." meta="Versions and dates on this page are samples" />
      <Prose>
        <ChangelogEntry
          sample
          version="2.4"
          date="2 Dec 2026"
          title="Walk-ins without the wait"
          summary="Add someone who turns up without a booking, straight from Today."
          changes={{
            added: ["Walk-ins: add a patient from Today without a booking, and they join the waiting room at once."],
            changed: ["The waiting room shows how long each person has waited, longest first."],
            fixed: ["Reminders no longer go out twice when an appointment moves to another time."],
          }}
        />
        <ChangelogEntry
          sample
          version="2.3"
          date="18 Nov 2026"
          title="A view for doctors"
          summary="Doctors see their own patients, without the rest of the clinic's day."
          changes={{
            added: ["A Doctor view: your own patients and visits only."],
            changed: ["Who's where marks the current time with a line, so gaps are easier to spot."],
            removed: ["The printable day sheet. Print Today's list instead."],
          }}
        />
        <ChangelogEntry
          sample
          version="2.2"
          date="4 Nov 2026"
          title="Reminders the assistant can draft"
          changes={{
            added: ["The assistant drafts reminder texts for tomorrow's patients, for you to check before they go."],
            fixed: ["First visits now add 15 minutes for registration, as the booking form says."],
          }}
        />
      </Prose>
    </>
  );
}
