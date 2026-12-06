"use client";
// Sample screen 3: a teacher takes the class register on a phone. Phone first: bottom tabs, 44 px tap targets, a
// sticky progress bar with the one action, an attendance grid as the visual, a sheet for a late reason, and a tour.
import { useState } from "react";
import {
  CalendarDays, Check, ClipboardCheck, Clock, MessageSquare, PenLine, Send, Users, UserRound, X, type LucideIcon,
} from "lucide-react";
import {
  AppShell, AssistantPanel, Avatar, Badge, Button, Card, DemoFrame, EmptyState, Field, PageHeader, Progress,
  SampleNote, SampleTag, Select, Sheet, Switch, Textarea, Timeline, createDemoState, toast, type Tour,
} from "../../kit";
import { cn } from "../../kit/lib/cn";
import { CLASS, DAY, LATE_REASONS, PUPILS, START, TEACHER, TIMETABLE, type Mark, type Pupil } from "./data";

const state = createDemoState<{ view: string; marks: Record<string, Mark>; reasons: Record<string, string>; submitted: string | null; remind: boolean; digest: boolean }>("register", {
  view: "register",
  marks: START,
  reasons: {},
  submitted: null,
  remind: true,
  digest: false,
});

export const REGISTER_TOURS: Tour[] = [
  {
    id: "register",
    title: "Take the register",
    line: "A class at a glance, one tap per pupil, and the office told when you submit.",
    minutes: 2,
    steps: [
      { path: "/school", target: '[data-tour="school-grid"]', title: "The class at a glance", body: "Every pupil as a square: here, late, absent or still to mark. The sample class arrives mostly marked, as if pupils tapped in.", prepare: () => state.set({ view: "register" }) },
      { path: "/school", target: '[data-tour="school-first"]', title: "One tap per pupil", body: "Here, late or absent: big targets for a phone in one hand. Late asks for a reason; absent tells the office when you submit." },
      { path: "/school", target: '[data-tour="school-submit"]', title: "Submit when it's complete", body: "The bar stays in reach while you scroll and counts what's left. Submitting is demo mode: nothing is sent." },
    ],
  },
];

const NAV = [{ items: [
  { id: "register", label: "Register", icon: ClipboardCheck },
  { id: "today", label: "Today", icon: CalendarDays },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "me", label: "Me", icon: UserRound },
] }];

export default function RegisterDemo({ navigate, pathname }: { navigate?: (p: string) => void; pathname?: string }) {
  const s = state.use();
  const [late, setLate] = useState<Pupil | null>(null);
  const title = NAV[0]!.items.find((i) => i.id === s.view)?.label ?? "Register";

  return (
    <DemoFrame
      product="Softech School"
      client="a sample school"
      note="pupils, classes and marks are samples"
      tours={REGISTER_TOURS}
      pathname={pathname}
      navigate={navigate}
      jumps={[
        {
          title: "Register",
          items: [
            { label: "Fresh register", icon: ClipboardCheck, onSelect: () => state.set({ view: "register", marks: Object.fromEntries(PUPILS.map((p) => [p.id, null])), submitted: null, reasons: {} }) },
            { label: "A late reason", icon: Clock, onSelect: () => (state.set({ view: "register" }), setLate(PUPILS[11]!)) },
            { label: "Submitted", icon: Send, onSelect: () => state.set({ view: "register", marks: Object.fromEntries(PUPILS.map((p) => [p.id, START[p.id] ?? "present"])), submitted: "08:52" }) },
            { label: "No messages", icon: MessageSquare, onSelect: () => state.set({ view: "messages" }) },
          ],
        },
      ]}
    >
      <AppShell
        product="Softech School"
        workspace="A sample school"
        nav={NAV}
        tabs={["register", "today", "messages", "me"]}
        current={s.view}
        onNavigate={(id) => state.set({ view: id })}
        width="narrow"
        title={<span className="font-medium text-ink">{s.view === "register" ? CLASS : title}</span>}
        actions={<Avatar name={TEACHER.replace("Ms ", "")} size={34} />}
        sidebarFooter={<SampleNote>Pupils, classes and marks are samples made up for this demo.</SampleNote>}
      >
        {s.view === "register" && <Register onLate={setLate} />}
        {s.view === "today" && <Today />}
        {s.view === "messages" && (
          <Card>
            <EmptyState icon={<MessageSquare size={22} />} title="No messages from parents today" line="When a parent writes about 7B, it lands here and on your phone." action={<Button variant="secondary" icon={<PenLine size={15} />} onClick={() => toast("Writing to parents isn't part of this sample", { tone: "info" })}>Write to a parent</Button>} />
          </Card>
        )}
        {s.view === "me" && <Me />}
      </AppShell>

      <LateSheet pupil={late} onClose={() => setLate(null)} />

      <AssistantPanel
        name="Class assistant"
        line="AI · sample replies in this demo"
        intro="Ask about 7B's attendance, your day or a note to a parent."
        launcher={{ label: "Ask", line: "About 7B", compact: true }}
        examples={[
          { icon: Clock, title: "Late this week", prompt: "Who has been late this week?" },
          { icon: Users, title: "Who's missing", prompt: "Who isn't marked yet?" },
          { icon: PenLine, title: "Note to a parent", prompt: "Draft a note to Kai's parents about lateness" },
          { icon: CalendarDays, title: "My day", prompt: "What's next on my timetable?" },
        ]}
        footnote="Replies in this demo are scripted samples. Nothing is sent to anyone."
        reply={(q) => registerReply(q)}
      />
    </DemoFrame>
  );
}

function registerReply(q: string) {
  const t = q.toLowerCase();
  const marks = state.get().marks;
  if (t.includes("late"))
    return t.includes("draft") || t.includes("note")
      ? { text: "Draft:\n“Dear parent, Kai has been late to registration twice this week. Could we have a quick word about mornings? Thank you, Ms Clarke.”", chips: ["Send it", "Make it warmer"] }
      : { text: "Two pupils have been late this week: Kai W. (twice) and Daisy M. (once). Nobody else.", chips: ["Draft a note to Kai's parents about lateness"] };
  if (t.includes("missing") || t.includes("marked")) {
    const left = PUPILS.filter((p) => !marks[p.id]).map((p) => p.name);
    return { text: left.length ? `Still to mark: ${left.join(", ")}.` : "Everyone is marked. You can submit the register." };
  }
  if (t.includes("next") || t.includes("timetable") || t.includes("day"))
    return { text: "Next: Period 1, Maths with 7B in Room 12 at 09:00. Then a free period, and playground duty at break." };
  if (t.includes("send") || t.includes("warmer"))
    return { text: "Done, in demo mode: nothing was sent. A live system would send it through the school's own parent messaging." };
  return { text: "In this demo I can answer about the sample class: who's late, who isn't marked, your timetable and notes to parents.", chips: ["Who isn't marked yet?"] };
}

const MARKS: { value: Exclude<Mark, null>; label: string; icon: LucideIcon; on: string }[] = [
  { value: "present", label: "Here", icon: Check, on: "bg-success text-white ring-success" },
  { value: "late", label: "Late", icon: Clock, on: "bg-warning text-white ring-warning" },
  { value: "absent", label: "Absent", icon: X, on: "bg-error text-white ring-error" },
];
const SQUARE: Record<string, string> = { present: "bg-success", late: "bg-warning", absent: "bg-error", none: "bg-surface ring-1 ring-inset ring-line-strong" };

function Register({ onLate }: { onLate: (p: Pupil) => void }) {
  const { marks, submitted, reasons } = state.use();
  const set = (p: Pupil, m: Mark) => {
    state.set((x) => ({ marks: { ...x.marks, [p.id]: m }, submitted: null }));
    if (m === "late") onLate(p);
  };
  const counts = { present: 0, late: 0, absent: 0, none: 0 };
  for (const p of PUPILS) counts[(marks[p.id] ?? "none") as keyof typeof counts]++;
  const marked = PUPILS.length - counts.none;
  const firstOpen = PUPILS.find((p) => !marks[p.id])?.id ?? PUPILS[0]!.id;

  return (
    <div className="grid gap-5">
      <PageHeader eyebrow={`${DAY} · registration 08:40`} title="Class 7B" chip={<SampleTag />} line="Tap each pupil's mark. Late and absent go to the office when you submit." />

      {/* Stays in reach while scrolling: progress and the one action */}
      <div className="sticky z-10 -mx-1 rounded-card bg-surface/95 p-3 shadow-card ring-1 ring-line backdrop-blur-md" style={{ top: "calc(var(--sx-bar) + 64px)" }} data-tour="school-submit">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline justify-between gap-2 text-small">
              <span className="font-medium text-ink">{submitted ? `Submitted ${submitted}` : `${marked} of ${PUPILS.length} marked`}</span>
              {!submitted && counts.none > 0 && <span className="num text-muted">{counts.none} to go</span>}
            </p>
            <Progress value={marked / PUPILS.length} tone={submitted ? "success" : "accent"} label="Register progress" className="mt-1.5" />
          </div>
          {submitted ? (
            <Badge tone="success" icon={<Check size={12} strokeWidth={3} />}>Sent</Badge>
          ) : (
            <Button
              disabled={counts.none > 0}
              icon={<Send size={15} />}
              onClick={() => {
                state.set({ submitted: "08:52" });
                toast(`Register submitted: ${counts.late} late, ${counts.absent} absent`, { demo: true });
              }}
            >
              Submit
            </Button>
          )}
        </div>
      </div>

      <Card title="The class at a glance" chip={<SampleTag />} data-tour="school-grid">
        <div className="grid grid-cols-[repeat(7,minmax(0,34px))] gap-1.5 sm:grid-cols-[repeat(14,minmax(0,30px))]" role="img" aria-label={`${counts.present} here, ${counts.late} late, ${counts.absent} absent, ${counts.none} still to mark`}>
          {PUPILS.map((p) => (
            <span key={p.id} title={p.name} className={cn("aspect-square rounded-[6px] transition-colors duration-300", SQUARE[marks[p.id] ?? "none"])} />
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-small text-body">
          {([["present", "Here"], ["late", "Late"], ["absent", "Absent"], ["none", "To mark"]] as const).map(([k, l]) => (
            <li key={k} className="flex items-center gap-1.5"><span aria-hidden className={cn("size-3 rounded-[3px]", SQUARE[k])} />{l} <span className="num font-medium text-ink">{counts[k]}</span></li>
          ))}
        </ul>
      </Card>

      <Card
        title="Pupils"
        chip={<SampleTag />}
        sub={`${PUPILS.length} in 7B`}
        padded={false}
        right={
          counts.none > 0 && (
            <Button size="sm" variant="secondary" onClick={() => state.set((x) => ({ marks: Object.fromEntries(PUPILS.map((p) => [p.id, x.marks[p.id] ?? "present"])) }))}>
              Mark the rest here
            </Button>
          )
        }
      >
        <ul className="mt-2 divide-y divide-line">
          {PUPILS.map((p) => {
            const m = marks[p.id] ?? null;
            return (
              <li key={p.id} className="flex items-center gap-3 px-4 py-2.5 sm:px-5" data-tour={p.id === firstOpen ? "school-first" : undefined}>
                <Avatar name={p.name} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-ui font-medium text-ink">{p.name}</p>
                  {m === "late" && reasons[p.id] ? (
                    <p className="truncate text-caption text-warning-ink">Late: {reasons[p.id]}</p>
                  ) : m === "absent" ? (
                    <p className="truncate text-caption text-error-ink">{p.note ?? "Office told when you submit"}</p>
                  ) : p.lateThisWeek ? (
                    <p className="truncate text-caption text-muted">Late {p.lateThisWeek}× this week</p>
                  ) : p.note ? (
                    <p className="truncate text-caption text-muted">{p.note}</p>
                  ) : null}
                </div>
                <div role="radiogroup" aria-label={`Mark for ${p.name}`} className="flex shrink-0 gap-1.5">
                  {MARKS.map((k) => {
                    const on = m === k.value;
                    const Icon = k.icon;
                    return (
                      <button
                        key={k.value}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        aria-label={k.label}
                        title={k.label}
                        onClick={() => set(p, on ? null : k.value)}
                        className={cn("tap flex size-11 items-center justify-center rounded-full ring-1 transition-colors duration-200", on ? k.on : "bg-surface text-muted ring-line hover:text-ink hover:ring-line-strong")}
                      >
                        <Icon size={18} strokeWidth={on ? 2.75 : 2} aria-hidden />
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}

function LateSheet({ pupil, onClose }: { pupil: Pupil | null; onClose: () => void }) {
  const [reason, setReason] = useState(LATE_REASONS[0]!);
  const [note, setNote] = useState("");
  const save = () => {
    if (!pupil) return;
    state.set((x) => ({ marks: { ...x.marks, [pupil.id]: "late" }, reasons: { ...x.reasons, [pupil.id]: note.trim() ? `${reason}, ${note.trim()}` : reason } }));
    toast(`${pupil.name} marked late`, { demo: true });
    setNote("");
    onClose();
  };
  return (
    <Sheet
      open={!!pupil}
      onClose={onClose}
      side="center"
      width={420}
      title={pupil ? `Why is ${pupil.name.split(" ")[0]} late?` : ""}
      description="Arrived 08:47 · sample"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Skip</Button>
          <Button onClick={save}>Save</Button>
        </>
      }
    >
      <div className="grid gap-4">
        <Field label="Reason">
          <Select value={reason} onChange={(e) => setReason(e.target.value)}>
            {LATE_REASONS.map((r) => <option key={r}>{r}</option>)}
          </Select>
        </Field>
        <Field label="Note for the office" optional>
          <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="e.g. bus was late" />
        </Field>
      </div>
    </Sheet>
  );
}

function Today() {
  return (
    <div className="grid gap-5">
      <PageHeader eyebrow={DAY} title="Your day" chip={<SampleTag />} line={`${TEACHER}, Maths`} />
      <Card>
        <Timeline
          items={TIMETABLE.map((t, i) => ({
            title: t.subject ? `${t.period} · ${t.subject}` : t.period,
            meta: t.room || undefined,
            time: t.time,
            state: t.now ? "current" : i === 0 ? "done" : "upcoming",
          }))}
        />
      </Card>
    </div>
  );
}

function Me() {
  const { remind, digest } = state.use();
  return (
    <div className="grid gap-5">
      <PageHeader title={TEACHER} line="Maths · form tutor of 7B" chip={<SampleTag />} />
      <Card title="Notifications" padded={false}>
        <div className="divide-y divide-line px-5 pb-2">
          <Switch checked={remind} onChange={(v) => state.set({ remind: v })} label="Remind me to take the register" hint="At 08:40 if it isn't submitted" />
          <Switch checked={digest} onChange={(v) => state.set({ digest: v })} label="Weekly attendance summary" hint="Fridays at 16:00" />
        </div>
      </Card>
      <SampleNote>A sample teacher and class. Settings here only change this demo, in this browser tab.</SampleNote>
    </div>
  );
}

export const REGISTER_ICON: LucideIcon = ClipboardCheck;
