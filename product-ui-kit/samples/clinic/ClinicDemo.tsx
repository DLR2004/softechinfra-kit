"use client";
// Sample screen 1: a clinic's front desk. Desktop first, form and sheet heavy: today's appointments, who's waiting,
// check someone in, book a new appointment, and an assistant that drafts reminders. All data is sample.
import { useMemo, useState } from "react";
import {
  BarChart3, Bell, CalendarDays, CalendarPlus, Clock, FileText, Hourglass, LayoutGrid, MessageSquare, Search, Send,
  Settings, Stethoscope, UserCheck, UserRound, Users, type LucideIcon,
} from "lucide-react";
import {
  AppShell, Avatar, Badge, Button, Card, Checkbox, DemoFrame, EmptyState, Field, Input, PageHeader, Progress,
  SampleNote, SampleTag, Select, Sheet, StatTile, Switch, Table, Tabs, Textarea, Timeline, TopBarButton,
  createDemoState, openAssistant, AssistantPanel, toast, type Column, type Tour, type Tone,
} from "../../kit";
import { APPTS, ARRIVALS, CLINICIANS, DAY, NOW, STATUS_LABEL, toMin, waited, type Appt, type ApptStatus } from "./data";

// States use the fixed status tones, never the accent (a client's red accent must not look like "Didn't arrive")
const TONE: Record<ApptStatus, Tone> = { done: "success", with: "info", waiting: "warning", booked: "neutral", late: "warning", "no-show": "error" };

const state = createDemoState<{
  view: string;
  role: "desk" | "doctor";
  statuses: Record<string, ApptStatus>;
  added: Appt[];
  loading: boolean;
  assistantOff: boolean;
}>("clinic", { view: "today", role: "desk", statuses: {}, added: [], loading: false, assistantOff: false });

export const CLINIC_TOURS: Tour[] = [
  {
    id: "clinic",
    title: "Run the front desk",
    line: "The morning at a glance, who's where, checking someone in and asking the assistant.",
    minutes: 3,
    steps: [
      { path: "/clinic", target: '[data-tour="clinic-stats"]', title: "The morning at a glance", body: "Booked, arrived, waiting and missed, with the longest wait named. Every figure here is sample data, and says so.", prepare: () => state.set({ view: "today" }) },
      { path: "/clinic", target: '[data-tour="clinic-schedule"]', title: "Who's where", body: "Each clinician's morning as a timeline, with now marked. Gaps show where a walk-in could fit." },
      { path: "/clinic", target: '[data-tour="clinic-list"]', title: "Check someone in", body: "Open any patient for their visit and history. Booked patients have a Check in button; try it. Nothing real is sent." },
      { path: "/clinic", target: '[data-tour="assistant"]', title: "Ask instead of searching", body: "The assistant drafts reminders and finds free slots. Its replies here are scripted samples, labelled as such." },
    ],
  },
];

const NAV = [
  { items: [{ id: "today", label: "Today", icon: LayoutGrid }] },
  {
    group: "Front desk",
    items: [
      { id: "appointments", label: "Appointments", icon: CalendarDays },
      { id: "patients", label: "Patients", icon: Users },
      { id: "messages", label: "Messages", icon: MessageSquare, badge: 2 },
    ],
  },
  { group: "Clinic", items: [{ id: "reports", label: "Reports", icon: BarChart3 }, { id: "settings", label: "Settings", icon: Settings }] },
];

export default function ClinicDemo({ navigate, pathname }: { navigate?: (p: string) => void; pathname?: string }) {
  const s = state.use();
  const [open, setOpen] = useState<string | null>(null);
  const [booking, setBooking] = useState(false);

  const appts = useMemo(() => [...APPTS, ...s.added].map((a) => ({ ...a, status: s.statuses[a.id] ?? a.status })).sort((a, b) => toMin(a.time) - toMin(b.time)), [s.statuses, s.added]);
  const mine = s.role === "doctor" ? appts.filter((a) => a.clinician === "rao") : appts;
  const current = appts.find((a) => a.id === open) ?? null;
  const checkIn = (a: Appt) => {
    state.set((x) => ({ statuses: { ...x.statuses, [a.id]: "waiting" } }));
    toast(`${a.patient} checked in`, { demo: true });
  };

  const title = NAV.flatMap((g) => g.items).find((i) => i.id === s.view)?.label ?? "Today";

  return (
    <DemoFrame
      product="Softech Clinic"
      client="a sample clinic"
      note="patients, times and figures are samples"
      tours={CLINIC_TOURS}
      pathname={pathname}
      navigate={navigate}
      roles={[{ id: "desk", label: "Front desk" }, { id: "doctor", label: "Doctor" }]}
      role={s.role}
      onRole={(r) => state.set({ role: r as "desk" | "doctor", view: "today" })}
      toggles={[
        { id: "loading", label: "Show the loading state", note: "Skeletons while the list loads", on: s.loading, onChange: (v) => state.set({ loading: v }) },
        { id: "ai", label: "Assistant switched off", note: "The honest 'not switched on here' note", on: s.assistantOff, onChange: (v) => state.set({ assistantOff: v }) },
      ]}
      jumps={[
        {
          title: "Front desk",
          items: [
            { label: "A patient's record", icon: UserRound, onSelect: () => (state.set({ view: "today" }), setOpen("a10")) },
            { label: "Book an appointment", icon: CalendarPlus, onSelect: () => (state.set({ view: "today" }), setBooking(true)) },
            { label: "An empty screen", icon: FileText, onSelect: () => state.set({ view: "reports" }) },
            { label: "Ask the assistant", icon: MessageSquare, onSelect: () => openAssistant() },
          ],
        },
      ]}
    >
      <AppShell
        product="Softech Clinic"
        workspace="A sample clinic"
        nav={NAV}
        current={s.view}
        onNavigate={(id) => state.set({ view: id })}
        title={<span className="font-medium text-ink">{title}</span>}
        actions={
          <>
            <TopBarButton icon={<Search size={17} />} label="Search patients" onClick={() => toast("Search isn't part of this sample", { tone: "info" })} />
            <TopBarButton icon={<Bell size={17} />} label="Notifications" count={2} onClick={() => toast("2 sample notifications", { tone: "info" })} />
            <span className="ml-1 hidden items-center gap-2 sm:flex">
              <Avatar name={s.role === "doctor" ? "Meera Rao" : "Front Desk"} size={34} />
              <span className="hidden leading-tight xl:block">
                <span className="block text-small font-medium text-ink">{s.role === "doctor" ? "Dr Meera Rao" : "Front desk"}</span>
                <span className="block text-caption text-muted">Sample login</span>
              </span>
            </span>
          </>
        }
        sidebarFooter={<SampleNote>Patients, times and figures are samples made up for this demo.</SampleNote>}
      >
        {s.view !== "today" ? (
          <Card>
            <EmptyState
              icon={<FileText size={22} />}
              title={`${title} isn't in this sample`}
              line="This demo shows the front desk's day. The other screens are built per client, from the same parts."
              action={<Button variant="secondary" onClick={() => state.set({ view: "today" })}>Back to today</Button>}
            />
          </Card>
        ) : (
          <Today appts={mine} doctor={s.role === "doctor"} loading={s.loading} onOpen={setOpen} onBook={() => setBooking(true)} onCheckIn={checkIn} />
        )}
      </AppShell>

      <PatientSheet appt={current} onClose={() => setOpen(null)} onCheckIn={checkIn} />
      <BookingSheet open={booking} onClose={() => setBooking(false)} onBooked={(a) => state.set((x) => ({ added: [...x.added, a] }))} />

      <AssistantPanel
        available={!s.assistantOff}
        name="Front desk assistant"
        line="AI · sample replies in this demo"
        intro="Ask about today's patients, free slots or a reminder to send."
        launcher={{ label: "Ask the assistant", line: "Slots, reminders, who's waiting" }}
        examples={[
          { icon: Hourglass, title: "Who's waiting?", prompt: "Who has been waiting longest?" },
          { icon: CalendarPlus, title: "Find a slot", prompt: "When is Dr Okafor free before 1 pm?" },
          { icon: Send, title: "Draft a reminder", prompt: "Draft a reminder for this afternoon's patients" },
          { icon: UserCheck, title: "Missed visits", prompt: "Who didn't arrive this morning?" },
        ]}
        footnote="Replies in this demo are scripted samples based on the sample day. Nothing is sent to anyone."
        reply={clinicReply}
      />
    </DemoFrame>
  );
}

function clinicReply(q: string) {
  const t = q.toLowerCase();
  if (t.includes("wait"))
    return { text: "Hiro Tanaka has waited longest: 12 minutes, for Nurse Lim (wound dressing). Fatima Ali has waited 5 minutes for Dr Rao, and Lucas Silva 2 minutes for Dr Okafor.", chips: ["Tell Nurse Lim", "Who's next for Dr Rao?"] };
  if (t.includes("free") || t.includes("slot"))
    return { text: "Dr Okafor is free 11:30 to 12:00 and 12:15 to 12:30. Shall I hold a slot?", chips: ["Hold 11:30", "Hold 12:15"] };
  if (t.includes("remind"))
    return { text: "Draft:\n“Hello, this is a reminder of your appointment today at {time} with {clinician}. Reply C to confirm or R to rearrange.”\n\nIt would go to 7 patients booked after 11:00.", chips: ["Send to all 7", "Edit the wording"] };
  if (t.includes("didn") || t.includes("missed") || t.includes("no-show") || t.includes("arrive"))
    return { text: "One missed visit this morning: Sam Whitaker, 09:30 with Dr Rao (back pain). It's his second this year. Grace Owens called to say she's running 10 minutes late.", chips: ["Offer Sam a new time"] };
  if (t.includes("hold") || t.includes("send") || t.includes("tell") || t.includes("offer"))
    return { text: "Done, in demo mode: nothing was really held or sent. In a live system this would go through the clinic's own booking and messaging." };
  return { text: "In this demo I can answer about the sample day: who's waiting, free slots, missed visits and reminder drafts.", chips: ["Who's waiting?", "Find a free slot"] };
}

function Today({ appts, doctor, loading, onOpen, onBook, onCheckIn }: { appts: Appt[]; doctor: boolean; loading: boolean; onOpen: (id: string) => void; onBook: () => void; onCheckIn: (a: Appt) => void }) {
  const [tab, setTab] = useState<"all" | "waiting" | "booked" | "done">("all");
  const count = (f: (a: Appt) => boolean) => appts.filter(f).length;
  const isWaiting = (a: Appt) => a.status === "waiting" || a.status === "with";
  const isBooked = (a: Appt) => a.status === "booked" || a.status === "late";
  const isDone = (a: Appt) => a.status === "done" || a.status === "no-show";
  const rows = appts.filter(tab === "waiting" ? isWaiting : tab === "booked" ? isBooked : tab === "done" ? isDone : () => true);
  const queue = appts.filter((a) => a.status === "waiting").sort((a, b) => waited(b) - waited(a));
  const longest = queue[0];

  const columns: Column<Appt>[] = [
    { key: "time", header: "Time", width: "84px", sortValue: (a) => toMin(a.time), cell: (a) => <span className="num font-medium text-ink">{a.time}</span>, phone: "secondary" },
    {
      key: "patient",
      header: "Patient",
      sortValue: (a) => a.patient,
      phone: "primary",
      cell: (a) => (
        <span className="flex items-center gap-2.5">
          <Avatar name={a.patient} size={30} />
          <span className="min-w-0">
            <span className="block truncate font-medium text-ink">{a.patient}{a.firstVisit && <Badge size="sm" tone="info" className="ml-2 align-[1px]">New</Badge>}</span>
            <span className="block truncate text-small text-muted">{a.reason}</span>
          </span>
        </span>
      ),
    },
    { key: "with", header: "With", phone: "secondary", cell: (a) => <span className="whitespace-nowrap text-body">{CLINICIANS.find((c) => c.id === a.clinician)?.short}</span> },
    {
      key: "status",
      header: "Status",
      sortValue: (a) => a.status,
      phone: "aside",
      cell: (a) => (
        <span className="flex items-center gap-2">
          <Badge tone={TONE[a.status]} dot>{STATUS_LABEL[a.status]}</Badge>
          {a.status === "waiting" && <span className="num hidden whitespace-nowrap text-caption text-muted xl:inline">{waited(a)} min</span>}
        </span>
      ),
    },
    {
      key: "act",
      header: <span className="sr-only">Action</span>,
      align: "right",
      phone: "hidden",
      cell: (a) =>
        isBooked(a) ? (
          <Button size="sm" variant="secondary" icon={<UserCheck size={14} />} onClick={(e) => (e.stopPropagation(), onCheckIn(a))}>Check in</Button>
        ) : null,
    },
  ];

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow={DAY}
        title={doctor ? "Dr Rao's morning" : "Today at the front desk"}
        chip={<SampleTag />}
        line={doctor ? "Your patients today, in order. Open one for their visit and history." : `${appts.length} appointments with 3 clinicians. Check people in as they arrive.`}
        actions={
          !doctor && (
            <>
              <Button variant="secondary" icon={<Send size={15} />} onClick={() => toast("Reminders sent to 7 patients", { demo: true })}>Send reminders</Button>
              <Button icon={<CalendarPlus size={16} />} onClick={onBook}>New appointment</Button>
            </>
          )
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-tour="clinic-stats">
        <StatTile label="Booked today" value={appts.length} chip={<SampleTag />} note={`${count((a) => a.status === "done")} seen so far`} />
        <StatTile label="Arrived" value={count((a) => !!a.arrived)} chip={<SampleTag />} trend={ARRIVALS} note="per half hour" />
        <StatTile label="Waiting now" value={queue.length} chip={<SampleTag />} note={longest ? `Longest ${waited(longest)} min` : "Nobody waiting"} />
        <StatTile label="Didn't arrive" value={count((a) => a.status === "no-show")} chip={<SampleTag />} delta={{ value: -1, kind: "abs", good: "down", baseline: "vs last Tuesday" }} />
      </div>

      <Schedule appts={appts} onOpen={onOpen} doctor={doctor} />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card padded={false} data-tour="clinic-list" className="order-2 xl:order-1">
          <div className="px-5 pt-4">
            <h2 className="flex items-center gap-2 text-ui font-semibold text-ink">Appointments <SampleTag /></h2>
            <Tabs
              label="Filter appointments"
              value={tab}
              onChange={setTab}
              className="mt-2"
              options={[
                { value: "all", label: "All", count: appts.length },
                { value: "waiting", label: "Here now", count: count(isWaiting) },
                { value: "booked", label: "Still to come", count: count(isBooked) },
                { value: "done", label: "Finished", count: count(isDone) },
              ]}
            />
          </div>
          <Table
            caption="Today's appointments"
            rows={rows}
            columns={columns}
            rowKey={(a) => a.id}
            onRowClick={(a) => onOpen(a.id)}
            rowLabel={(a) => `Open ${a.patient}'s visit`}
            loading={loading}
            defaultSort={{ key: "time", dir: "asc" }}
            empty={<EmptyState compact icon={<Users size={20} />} title="Nobody here" line="No appointments match this filter." />}
          />
        </Card>

        <Card title="Waiting room" chip={<SampleTag />} sub={`${queue.length} waiting · now ${NOW}`} className="order-1 xl:order-2">
          {queue.length === 0 ? (
            <EmptyState compact tone="success" icon={<UserCheck size={20} />} title="Nobody waiting" line="Everyone who has arrived is with a clinician." />
          ) : (
            <ul className="grid gap-3">
              {queue.map((a) => (
                <li key={a.id}>
                  <button type="button" onClick={() => onOpen(a.id)} className="tap w-full rounded-tile p-2 -m-2 text-left hover:bg-canvas">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-ui font-medium text-ink">{a.patient}</span>
                      <span className="num shrink-0 text-small text-muted">{waited(a)} min</span>
                    </span>
                    <span className="mt-0.5 block truncate text-small text-muted">for {CLINICIANS.find((c) => c.id === a.clinician)?.name} · {a.time}</span>
                    <Progress value={waited(a) / 20} tone={waited(a) >= 10 ? "warning" : "accent"} label={`${a.patient} has waited ${waited(a)} of a 20 minute target`} className="mt-2" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 flex items-center gap-1.5 text-caption text-muted"><Clock size={13} aria-hidden /> Bars fill towards a 20 minute wait</p>
        </Card>
      </div>
    </div>
  );
}

/** Each clinician's morning as a lane, 09:00 to 13:00, with now marked. Scrolls inside its card on phones. */
function Schedule({ appts, onOpen, doctor }: { appts: Appt[]; onOpen: (id: string) => void; doctor: boolean }) {
  const start = toMin("09:00"), end = toMin("13:00"), span = end - start;
  const pct = (m: number) => `${((m - start) / span) * 100}%`;
  const hours = ["09:00", "10:00", "11:00", "12:00", "13:00"];
  const fill: Record<ApptStatus, string> = {
    done: "bg-sand text-muted",
    with: "bg-info-soft text-info-ink ring-1 ring-info/25",
    waiting: "bg-warning-soft text-warning-ink ring-1 ring-warning/25",
    booked: "bg-surface text-body ring-1 ring-inset ring-line-strong",
    late: "bg-warning-soft text-warning-ink ring-1 ring-warning/40",
    "no-show": "bg-error-soft text-error-ink line-through",
  };
  const people = doctor ? CLINICIANS.filter((c) => c.id === "rao") : CLINICIANS;
  return (
    <Card title="Who's where" sub="09:00 to 13:00 · open any block" chip={<SampleTag />} padded={false} data-tour="clinic-schedule">
      <div className="rail overflow-x-auto px-5 pb-5 pt-3">
        <div className="relative min-w-[640px]">
          <div className="relative ml-[150px] h-4 text-caption text-muted" aria-hidden>
            {hours.map((h, i) => (
              <span key={h} className="num absolute top-0 whitespace-nowrap" style={{ left: pct(toMin(h)), transform: `translateX(${i === 0 ? "0" : i === hours.length - 1 ? "-100%" : "-50%"})` }}>{h}</span>
            ))}
          </div>
          <div className="mt-2 grid gap-2">
            {people.map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <div className="w-[138px] shrink-0">
                  <p className="truncate text-small font-medium text-ink">{c.name}</p>
                  <p className="text-caption text-muted">{c.role} · {c.room}</p>
                </div>
                <div className="relative h-11 flex-1 rounded-[10px] bg-canvas">
                  {hours.slice(1, -1).map((h) => <span key={h} aria-hidden className="absolute inset-y-0 w-px bg-line" style={{ left: pct(toMin(h)) }} />)}
                  {appts.filter((a) => a.clinician === c.id).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => onOpen(a.id)}
                      title={`${a.time} ${a.patient}: ${STATUS_LABEL[a.status]}`}
                      aria-label={`${a.time}, ${a.patient}, ${STATUS_LABEL[a.status]}`}
                      className={`absolute inset-y-1 overflow-hidden rounded-[7px] px-1.5 text-left text-[11px] font-medium leading-[34px] transition-[filter] hover:brightness-95 ${fill[a.status]}`}
                      style={{ left: `calc(${pct(toMin(a.time))} + 1px)`, width: `calc(${(a.minutes / span) * 100}% - 2px)` }}
                    >
                      <span className="block truncate">{a.patient.split(" ")[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* now */}
          <div aria-hidden className="pointer-events-none absolute bottom-0 top-6" style={{ left: `calc(150px + (100% - 150px) * ${(toMin(NOW) - start) / span})` }}>
            <span className="absolute -top-1 -translate-x-1/2 rounded-full bg-ink px-1.5 text-[10px] font-semibold leading-4 text-white">{NOW}</span>
            <span className="absolute bottom-0 top-3 w-0.5 -translate-x-1/2 rounded-full bg-ink" />
          </div>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-caption text-muted" aria-label="Key">
          {(["done", "with", "waiting", "booked", "no-show"] as ApptStatus[]).map((k) => (
            <li key={k} className="flex items-center gap-1.5"><span aria-hidden className={`size-3 rounded-[3px] ${fill[k]}`} />{STATUS_LABEL[k]}</li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function PatientSheet({ appt, onClose, onCheckIn }: { appt: Appt | null; onClose: () => void; onCheckIn: (a: Appt) => void }) {
  const a = appt;
  const c = a && CLINICIANS.find((x) => x.id === a.clinician);
  const booked = a && (a.status === "booked" || a.status === "late");
  const steps = a
    ? [
        { title: "Booked", meta: "By phone, last week", state: "done" as const },
        { title: "Arrived", time: a.arrived, meta: a.arrived ? "Checked in at the desk" : a.status === "no-show" ? "Didn't arrive" : "Not yet", state: a.arrived ? ("done" as const) : a.status === "no-show" ? ("problem" as const) : ("upcoming" as const) },
        { title: `With ${c?.name ?? "the clinician"}`, meta: c?.room, state: a.status === "with" ? ("current" as const) : a.status === "done" ? ("done" as const) : ("upcoming" as const) },
        { title: "Visit finished", meta: a.status === "done" ? "Seen today" : "Next: any follow-up the clinician asks for", state: a.status === "done" ? ("done" as const) : ("upcoming" as const) },
      ]
    : [];
  return (
    <Sheet
      open={!!a}
      onClose={onClose}
      title={a?.patient ?? ""}
      chip={<SampleTag />}
      description={a ? `${a.age} · ${a.reason}` : undefined}
      footer={
        a && (
          <>
            <Button variant="secondary" icon={<MessageSquare size={15} />} onClick={() => (onClose(), toast(`Message sent to ${a.patient}`, { demo: true }))}>Message</Button>
            {booked ? (
              <Button icon={<UserCheck size={15} />} onClick={() => (onCheckIn(a), onClose())}>Check in</Button>
            ) : (
              <Button variant="inverse" onClick={onClose}>Done</Button>
            )}
          </>
        )
      }
    >
      {a && c && (
        <div className="grid gap-5">
          <div className="flex items-center gap-3">
            <Avatar name={a.patient} size={44} />
            <div className="min-w-0">
              <Badge tone={TONE[a.status]} dot>{STATUS_LABEL[a.status]}</Badge>
              {a.firstVisit && <Badge tone="info" className="ml-1.5">First visit</Badge>}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-tile bg-canvas p-4 text-small">
            <div><dt className="text-muted">Time</dt><dd className="num mt-0.5 font-medium text-ink">{a.time} · {a.minutes} min</dd></div>
            <div><dt className="text-muted">With</dt><dd className="mt-0.5 font-medium text-ink">{c.name}</dd></div>
            <div><dt className="text-muted">Room</dt><dd className="mt-0.5 font-medium text-ink">{c.room}</dd></div>
            <div><dt className="text-muted">Arrived</dt><dd className="num mt-0.5 font-medium text-ink">{a.status === "waiting" ? `${a.arrived}, waiting ${waited(a)} min` : a.arrived ?? (a.status === "no-show" ? "Didn't arrive" : "Not yet")}</dd></div>
          </dl>
          {a.note && <p className="rounded-tile bg-warning-soft px-3.5 py-2.5 text-small text-warning-ink">{a.note}</p>}
          <div>
            <h3 className="mb-3 text-small font-semibold text-ink">Today's visit</h3>
            <Timeline items={steps} />
          </div>
          <SampleNote>A sample patient. A live system would show the clinic's own record here, to the people allowed to see it.</SampleNote>
        </div>
      )}
    </Sheet>
  );
}

/** Each clinician's free 15-minute starts after now, from the sample schedule */
const FREE: Record<string, string[]> = { rao: ["11:15", "11:45", "12:00", "12:30"], okafor: ["11:30", "11:45", "12:15"], lim: ["11:00", "12:00", "12:15", "12:30"] };

function BookingSheet({ open, onClose, onBooked }: { open: boolean; onClose: () => void; onBooked: (a: Appt) => void }) {
  const [name, setName] = useState("");
  const [who, setWho] = useState("okafor");
  const [time, setTime] = useState(FREE.okafor![0]!);
  const [reason, setReason] = useState("");
  const [remind, setRemind] = useState(true);
  const [first, setFirst] = useState(false);
  const [tried, setTried] = useState(false);
  const err = tried && !name.trim() ? "Add the patient's name, so the desk knows who to expect." : undefined;
  const submit = () => {
    setTried(true);
    if (!name.trim()) return;
    onBooked({ id: `n${Date.now()}`, time, minutes: 15, patient: name.trim(), age: 30, reason: reason.trim() || "Appointment", clinician: who, status: "booked", firstVisit: first });
    toast(`${name.trim()} booked at ${time}${remind ? ", reminder set" : ""}`, { demo: true });
    setName(""); setReason(""); setTried(false); setFirst(false);
    onClose();
  };
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="New appointment"
      description="Today · sample day"
      chip={<SampleTag />}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button icon={<CalendarPlus size={16} />} onClick={submit}>Book it</Button>
        </>
      }
    >
      <form className="grid gap-4" onSubmit={(e) => (e.preventDefault(), submit())} noValidate>
        <Field label="Patient's name" required error={err}>
          <Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" placeholder="First and last name" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="With">
            <Select value={who} onChange={(e) => (setWho(e.target.value), setTime(FREE[e.target.value]![0]!))}>
              {CLINICIANS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="Time" hint="Free slots only">
            <Select value={time} onChange={(e) => setTime(e.target.value)}>
              {FREE[who]!.map((t) => <option key={t}>{t}</option>)}
            </Select>
          </Field>
        </div>
        <Field label="Reason" optional hint="A few words for the clinician">
          <Textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} placeholder="e.g. follow-up on test results" />
        </Field>
        <div className="grid divide-y divide-line rounded-tile ring-1 ring-line">
          <div className="px-3.5"><Switch checked={remind} onChange={setRemind} label="Send a reminder" hint="By text, 2 hours before" /></div>
          <div className="px-3.5"><Checkbox checked={first} onChange={(e) => setFirst(e.target.checked)} label="First visit" hint="Adds 15 minutes for registration" /></div>
        </div>
        <p className="flex items-center gap-1.5 text-caption text-muted"><Stethoscope size={13} aria-hidden /> In this demo nothing is booked or sent.</p>
      </form>
    </Sheet>
  );
}

export const CLINIC_ICON: LucideIcon = Stethoscope;
