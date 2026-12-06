"use client";
// Sample screen 2: a courier's dispatch board. A dense desktop table that turns into rows on phones: exceptions
// first, filter chips, stat tiles, a shipment drawer with its timeline, and the empty and loading states. All sample.
import { useMemo, useState } from "react";
import {
  AlertTriangle, ArrowRight, BarChart3, Bell, CalendarClock, CheckCircle2, MapPin, MessageSquare, Package, PhoneCall, Printer,
  Route, Search, Settings, Truck, UserPlus, Users, Warehouse, type LucideIcon,
} from "lucide-react";
import {
  AppShell, AssistantPanel, Avatar, Badge, Button, Card, Chip, DemoFrame, EmptyState, IconTile, PageHeader, Progress,
  SampleNote, SampleTag, SearchInput, Segmented, Sheet, Skeleton, StatTile, Table, Timeline, TopBarButton,
  createDemoState, openAssistant, toast, type Column, type TimelineItem, type Tone, type Tour,
} from "../../kit";
import { DAY, DELIVERED_TREND, NOW, ON_ROAD_TREND, SHIPMENTS, STATUS_LABEL, type ShipStatus, type Shipment } from "./data";

// States use the fixed status tones, never the accent
const TONE: Record<ShipStatus, Tone> = { "at-hub": "neutral", "on-road": "info", out: "info", delayed: "warning", delivered: "success" };
const ICON: Record<string, LucideIcon> = { "Tell the customer": MessageSquare, "Book a second attempt": CalendarClock, "Assign a driver": UserPlus, "Call the recipient": PhoneCall, "Re-print the label": Printer };

const state = createDemoState<{ view: string; day: "today" | "tomorrow"; resolved: string[]; filter: string; loading: boolean }>("dispatch", {
  view: "dispatch",
  day: "today",
  resolved: [],
  filter: "all",
  loading: false,
});

export const DISPATCH_TOURS: Tour[] = [
  {
    id: "dispatch",
    title: "Clear the board",
    line: "Exceptions first, then every shipment on the road, filtered in one tap.",
    minutes: 2,
    steps: [
      { path: "/logistics", target: '[data-tour="dispatch-exceptions"]', title: "Exceptions first", body: "Anything that needs a person sits at the top, with the next action on its button. Resolve one: it leaves the list.", prepare: () => state.set({ view: "dispatch", day: "today" }) },
      { path: "/logistics", target: '[data-tour="dispatch-filters"]', title: "Filter in one tap", body: "Chips with live counts narrow the board; search finds a customer or a shipment number." },
      { path: "/logistics", target: '[data-tour="dispatch-table"]', title: "Every shipment, one row", body: "Route, driver, arrival and progress. Open any row for its timeline and proof of delivery. On a phone, the table becomes rows." },
    ],
  },
];

const NAV = [
  { items: [{ id: "dispatch", label: "Dispatch", icon: Route }] },
  {
    group: "Operations",
    items: [
      { id: "shipments", label: "Shipments", icon: Package },
      { id: "drivers", label: "Drivers", icon: Truck },
      { id: "depots", label: "Depots", icon: Warehouse },
    ],
  },
  { group: "Business", items: [{ id: "customers", label: "Customers", icon: Users }, { id: "reports", label: "Reports", icon: BarChart3 }, { id: "settings", label: "Settings", icon: Settings }] },
];

export default function DispatchDemo({ navigate, pathname }: { navigate?: (p: string) => void; pathname?: string }) {
  const s = state.use();
  const [open, setOpen] = useState<string | null>(null);
  const ships = SHIPMENTS;
  const exceptions = ships.filter((x) => x.exception && !s.resolved.includes(x.id));
  const current = ships.find((x) => x.id === open) ?? null;
  const resolve = (x: Shipment) => {
    state.set((st) => ({ resolved: [...st.resolved, x.id] }));
    toast(`${x.exception!.action}: done for ${x.id}`, { demo: true, action: { label: "Undo", onClick: () => state.set((st) => ({ resolved: st.resolved.filter((r) => r !== x.id) })) } });
  };
  const title = NAV.flatMap((g) => g.items).find((i) => i.id === s.view)?.label ?? "Dispatch";

  return (
    <DemoFrame
      product="Softech Dispatch"
      client="a sample courier"
      note="shipments, drivers and figures are samples"
      tours={DISPATCH_TOURS}
      pathname={pathname}
      navigate={navigate}
      toggles={[
        { id: "loading", label: "Show the loading state", note: "Skeleton rows while the board loads", on: s.loading, onChange: (v) => state.set({ loading: v }) },
      ]}
      jumps={[
        {
          title: "Dispatch",
          items: [
            { label: "An exception", icon: AlertTriangle, onSelect: () => (state.set({ view: "dispatch", day: "today" }), setOpen("DL-4105")) },
            { label: "A delivered shipment", icon: CheckCircle2, onSelect: () => (state.set({ view: "dispatch", day: "today" }), setOpen("DL-4106")) },
            { label: "All exceptions cleared", icon: CheckCircle2, onSelect: () => state.set({ view: "dispatch", day: "today", resolved: ships.filter((x) => x.exception).map((x) => x.id) }) },
            { label: "Tomorrow (empty)", icon: CalendarClock, onSelect: () => state.set({ view: "dispatch", day: "tomorrow" }) },
          ],
        },
      ]}
    >
      <AppShell
        product="Softech Dispatch"
        workspace="A sample courier"
        tone="ink"
        width="wide"
        nav={NAV.map((g) => ({ ...g, items: g.items.map((i) => (i.id === "dispatch" ? { ...i, badge: exceptions.length || undefined } : i)) }))}
        current={s.view}
        onNavigate={(id) => state.set({ view: id })}
        title={<span className="flex items-center gap-2"><span className="font-medium text-ink">{title}</span><span className="hidden text-muted sm:inline">· {NOW}, sample day</span></span>}
        actions={
          <>
            <TopBarButton icon={<Bell size={17} />} label="Alerts" count={exceptions.length || undefined} onClick={() => state.set({ view: "dispatch" })} />
            <span className="ml-1 hidden items-center gap-2 sm:flex">
              <Avatar name="Dispatch Desk" size={34} />
              <span className="hidden leading-tight xl:block">
                <span className="block text-small font-medium text-ink">Dispatch desk</span>
                <span className="block text-caption text-muted">Sample login</span>
              </span>
            </span>
          </>
        }
        sidebarFooter={<SampleNote dark>Shipments, drivers and figures are samples made up for this demo.</SampleNote>}
      >
        {s.view !== "dispatch" ? (
          <Card>
            <EmptyState icon={<Package size={22} />} title={`${title} isn't in this sample`} line="This demo shows the dispatch board. The other screens are built per client, from the same parts." action={<Button variant="secondary" onClick={() => state.set({ view: "dispatch" })}>Back to dispatch</Button>} />
          </Card>
        ) : (
          <Board ships={ships} exceptions={exceptions} day={s.day} filter={s.filter} loading={s.loading} onOpen={setOpen} onResolve={resolve} />
        )}
      </AppShell>

      <ShipmentSheet ship={current} resolved={!!current && s.resolved.includes(current.id)} onResolve={resolve} onClose={() => setOpen(null)} />

      <AssistantPanel
        name="Dispatch assistant"
        line="AI · sample replies in this demo"
        intro="Ask about drivers, delays or a message to a customer."
        launcher={{ label: "Ask the assistant", line: "Delays, drivers, messages" }}
        examples={[
          { icon: Truck, title: "Who's behind?", prompt: "Which drivers are running behind?" },
          { icon: AlertTriangle, title: "Exceptions", prompt: "Summarise today's exceptions" },
          { icon: MessageSquare, title: "Delay message", prompt: "Draft a delay message for Cedar & Oak" },
          { icon: Route, title: "Re-plan", prompt: "Who can take the Parkview parcels?" },
        ]}
        footnote="Replies in this demo are scripted samples based on the sample day. Nothing is sent to anyone."
        reply={dispatchReply}
      />
    </DemoFrame>
  );
}

function dispatchReply(q: string) {
  const t = q.toLowerCase();
  if (t.includes("behind") || t.includes("late"))
    return { text: "Sara L. is 35 minutes behind on the Hilltop run after a road closure. Everyone else is within 10 minutes of plan.", chips: ["Tell Sara's customers", "Who can help Sara?"] };
  if (t.includes("exception") || t.includes("summar"))
    return { text: "5 open:\n• 2 delays (Hilltop road closure, Parkview missed van)\n• 1 failed delivery at Lakeside, recipient not in\n• 1 address without a unit number in Old Town\n• 1 damaged label at North Depot", chips: ["Start with the oldest"] };
  if (t.includes("message") || t.includes("cedar"))
    return { text: "Draft:\n“Your delivery from us is running about 35 minutes late because of a road closure. It should now arrive around 14:40. Sorry for the wait.”", chips: ["Send it", "Make it shorter"] };
  if (t.includes("parkview") || t.includes("take") || t.includes("help"))
    return { text: "Tomás R. passes Parkview at about 13:30 with space for 10 parcels. Adding the 8 Summit Sports parcels adds 12 minutes to his run.", chips: ["Give them to Tomás"] };
  if (t.includes("send") || t.includes("give") || t.includes("tell") || t.includes("start"))
    return { text: "Done, in demo mode: nothing was really sent or changed. A live system would do this through the courier's own tools." };
  return { text: "In this demo I can answer about the sample day: delays, exceptions, drivers and customer messages.", chips: ["Who's behind?", "Summarise today's exceptions"] };
}

function Board({ ships, exceptions, day, filter, loading, onOpen, onResolve }: { ships: Shipment[]; exceptions: Shipment[]; day: "today" | "tomorrow"; filter: string; loading: boolean; onOpen: (id: string) => void; onResolve: (x: Shipment) => void }) {
  const [q, setQ] = useState("");
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: ships.length };
    for (const x of ships) c[x.status] = (c[x.status] ?? 0) + 1;
    return c;
  }, [ships]);
  const rows = ships.filter((x) => (filter === "all" || x.status === filter) && (!q || `${x.id} ${x.customer} ${x.to}`.toLowerCase().includes(q.toLowerCase())));

  const columns: Column<Shipment>[] = [
    { key: "id", header: "Shipment", width: "112px", sortValue: (x) => x.id, phone: "secondary", cell: (x) => <span className="num font-medium text-ink">{x.id}</span> },
    { key: "customer", header: "Customer", sortValue: (x) => x.customer, phone: "primary", cell: (x) => <span className="font-medium text-ink">{x.customer}</span> },
    {
      key: "route",
      header: "Route",
      phone: "secondary",
      cell: (x) => (
        <span className="flex items-center gap-1.5 whitespace-nowrap text-body">
          <span className="hidden lg:inline">{x.from}</span>
          <ArrowRight size={13} className="hidden text-muted lg:inline" aria-hidden />
          <span className="lg:hidden"><MapPin size={12} className="mr-0.5 inline text-muted" aria-hidden /></span>
          {x.to}
        </span>
      ),
    },
    { key: "driver", header: "Driver", hideOnTablet: true, phone: "hidden", cell: (x) => (x.driver ? <span className="text-body">{x.driver}</span> : <Badge tone="warning" size="sm">Unassigned</Badge>) },
    { key: "eta", header: "Arrives", align: "right", sortValue: (x) => x.eta, phone: "hidden", cell: (x) => (x.eta ? <span className="text-ink">{x.eta}</span> : <span className="text-muted">Not set</span>) },
    {
      key: "status",
      header: "Status",
      width: "190px",
      sortValue: (x) => x.progress,
      phone: "aside",
      cell: (x) => (
        <span className="grid min-w-[120px] gap-1.5">
          <Badge tone={TONE[x.status]} dot className="w-fit">{STATUS_LABEL[x.status]}</Badge>
          <Progress value={x.progress} tone={x.status === "delayed" ? "warning" : x.status === "delivered" ? "success" : "accent"} label={`${x.id} is ${Math.round(x.progress * 100)}% along its route`} className="hidden md:block" />
        </span>
      ),
    },
  ];

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow={DAY}
        title="Dispatch"
        chip={<SampleTag />}
        line="Exceptions first, then everything on the road."
        actions={
          <>
            <Segmented label="Day" value={day} onChange={(v) => state.set({ day: v })} options={[{ value: "today", label: "Today" }, { value: "tomorrow", label: "Tomorrow" }]} />
            {day === "today" && exceptions.length > 0 && <Button icon={<AlertTriangle size={16} />} onClick={() => onOpen(exceptions[0]!.id)}>Next exception</Button>}
          </>
        }
      />

      {day === "tomorrow" ? (
        <Card>
          <EmptyState icon={<CalendarClock size={22} />} title="Tomorrow isn't planned yet" line="Runs are planned at 18:00 from the day's bookings. Until then, new shipments wait here." action={<Button variant="secondary" onClick={() => state.set({ day: "today" })}>Back to today</Button>} />
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <StatTile label="On the road" value={41} chip={<SampleTag />} trend={ON_ROAD_TREND} trendTone="info" note="all depots, now" />
            <StatTile label="Delivered today" value={128} chip={<SampleTag />} trend={DELIVERED_TREND} trendTone="success" delta={{ value: 0.062, good: "up", baseline: "all depots, vs last Monday" }} />
            <StatTile label="Open exceptions" value={exceptions.length} chip={<SampleTag />} note={exceptions.length ? "on your desk · oldest 1 h 12 min" : "All clear on your desk"} />
            <StatTile label="On time" value="94.6%" chip={<SampleTag />} delta={{ value: 1.4, kind: "pts", good: "up", baseline: "all depots, vs last week" }} trend={[92.8, 93.4, 93.1, 93.9, 94.2, 94.6]} />
          </div>

          <Card title="Needs a person" chip={<SampleTag />} sub={exceptions.length ? `${exceptions.length} open, oldest first` : undefined} padded={false} data-tour="dispatch-exceptions">
            {exceptions.length === 0 ? (
              <EmptyState compact tone="success" icon={<CheckCircle2 size={20} />} title="No exceptions" line="Everything on the road is on plan. New ones appear here first." />
            ) : (
              <ul className="divide-y divide-line">
                {exceptions.map((x) => {
                  const Icon = ICON[x.exception!.action] ?? AlertTriangle;
                  return (
                    <li key={x.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-3.5 sm:flex-nowrap">
                      <IconTile icon={<AlertTriangle size={17} />} tone={x.exception!.tone} size={38} />
                      <button type="button" onClick={() => onOpen(x.id)} className="min-w-0 flex-1 basis-[calc(100%-60px)] text-left sm:basis-auto">
                        <span className="flex flex-wrap items-center gap-x-2 text-ui font-medium text-ink">
                          {x.customer} <span className="num text-small font-normal text-muted">{x.id} · {x.to}</span>
                        </span>
                        <span className="mt-0.5 block text-small text-body">{x.exception!.reason}</span>
                      </button>
                      <Button size="sm" variant="secondary" icon={<Icon size={14} />} onClick={() => onResolve(x)} className="ml-[54px] sm:ml-0">{x.exception!.action}</Button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card padded={false} title="Your desk" chip={<SampleTag />} sub={`${ships.length} shipments from Central Hub and North Depot`}>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-3" data-tour="dispatch-filters">
              <div className="rail -mx-5 flex min-w-0 flex-1 gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                {(["all", "at-hub", "on-road", "out", "delayed", "delivered"] as const).map((f) => (
                  <Chip key={f} selected={filter === f} count={counts[f] ?? 0} onClick={() => state.set({ filter: f })}>
                    {f === "all" ? "All" : STATUS_LABEL[f]}
                  </Chip>
                ))}
              </div>
              <SearchInput label="Search shipments" placeholder="Customer, place or number" value={q} onChange={(e) => setQ(e.target.value)} className="w-full sm:w-64" />
            </div>
            <div className="mt-3 border-t border-line" data-tour="dispatch-table">
              <Table
                caption="Shipments"
                rows={rows}
                columns={columns}
                rowKey={(x) => x.id}
                onRowClick={(x) => onOpen(x.id)}
                rowLabel={(x) => `Open ${x.id} for ${x.customer}`}
                loading={loading}
                empty={<EmptyState compact icon={<Search size={20} />} title="No shipments match" line={q ? `Nothing for “${q}” with this filter.` : "Nothing with this status right now."} action={<Button size="sm" variant="secondary" onClick={() => (setQ(""), state.set({ filter: "all" }))}>Show all</Button>} />}
              />
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

function ShipmentSheet({ ship, resolved, onResolve, onClose }: { ship: Shipment | null; resolved: boolean; onResolve: (x: Shipment) => void; onClose: () => void }) {
  const x = ship;
  const items: TimelineItem[] = x
    ? [
        { title: `Collected from ${x.customer}`, time: x.collected, state: "done" },
        { title: `At ${x.from}`, time: x.hub, meta: x.driver ? undefined : "Waiting for a driver", state: x.hub ? (x.status === "at-hub" ? (x.exception && !resolved ? "problem" : "current") : "done") : "upcoming" },
        { title: "Out for delivery", time: x.outAt, meta: x.driver ? `With ${x.driver}` : undefined, state: x.outAt ? (x.status === "delivered" ? "done" : x.exception && !resolved ? "problem" : "current") : "upcoming" },
        { title: `Delivered to ${x.to}`, time: x.deliveredAt, meta: x.signedBy ? `Signed: ${x.signedBy}` : x.eta ? `Expected ${x.eta}` : undefined, state: x.status === "delivered" ? "done" : "upcoming" },
      ]
    : [];
  return (
    <Sheet
      open={!!x}
      onClose={onClose}
      title={x?.id ?? ""}
      chip={x && <Badge tone={TONE[x.status]} dot>{STATUS_LABEL[x.status]}</Badge>}
      description={x ? `${x.customer} · ${x.parcels} parcel${x.parcels === 1 ? "" : "s"} · ${x.service}` : undefined}
      footer={
        x && (
          <>
            <Button variant="secondary" icon={<MessageSquare size={15} />} onClick={() => (onClose(), toast(`Message sent to ${x.driver ?? "the depot"}`, { demo: true }))}>{x.driver ? "Message driver" : "Message depot"}</Button>
            {x.exception && !resolved ? (
              <Button onClick={() => (onResolve(x), onClose())}>{x.exception.action}</Button>
            ) : (
              <Button variant="inverse" onClick={onClose}>Done</Button>
            )}
          </>
        )
      }
    >
      {x && (
        <div className="grid gap-5">
          {x.exception && !resolved && (
            <p className={`flex items-start gap-2 rounded-tile px-3.5 py-2.5 text-small ${x.exception.tone === "error" ? "bg-error-soft text-error-ink" : "bg-warning-soft text-warning-ink"}`}>
              <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden /> {x.exception.reason}
            </p>
          )}
          <div className="rounded-tile bg-canvas p-4">
            <div className="flex items-center justify-between text-small">
              <span className="font-medium text-ink">{x.from}</span>
              <span className="font-medium text-ink">{x.to}</span>
            </div>
            <Progress value={x.progress} tone={x.status === "delayed" ? "warning" : x.status === "delivered" ? "success" : "accent"} label="Route progress" className="mt-2" />
            <p className="num mt-2 text-caption text-muted">{Math.round(x.progress * 100)}% of the route · {x.status === "delivered" ? `delivered ${x.deliveredAt}` : !x.eta ? "no arrival time yet" : `arrives about ${x.eta}`}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-small">
            <div><dt className="text-muted">Driver</dt><dd className="mt-0.5 font-medium text-ink">{x.driver ?? "Not assigned"}</dd></div>
            <div><dt className="text-muted">Service</dt><dd className="mt-0.5 font-medium text-ink">{x.service}</dd></div>
            <div><dt className="text-muted">Parcels</dt><dd className="num mt-0.5 font-medium text-ink">{x.parcels}</dd></div>
            <div><dt className="text-muted">Collected</dt><dd className="num mt-0.5 font-medium text-ink">{x.collected}</dd></div>
          </dl>
          <div>
            <h3 className="mb-3 text-small font-semibold text-ink">Timeline</h3>
            <Timeline items={items} />
          </div>
          <div>
            <h3 className="mb-2 text-small font-semibold text-ink">Proof of delivery</h3>
            {x.status === "delivered" ? (
              <p className="rounded-tile bg-success-soft px-3.5 py-2.5 text-small text-success-ink">Delivered {x.deliveredAt} · {x.signedBy} <SampleTag className="ml-1 align-[1px]" /></p>
            ) : (
              <div className="flex items-center gap-3 rounded-tile p-3 ring-1 ring-line">
                <Skeleton className="size-12 rounded-[10px]" />
                <p className="text-small text-muted">The photo and signature appear here once it's delivered.</p>
              </div>
            )}
          </div>
          <SampleNote>A sample shipment. A live board reads the courier's own system.</SampleNote>
        </div>
      )}
    </Sheet>
  );
}

export const DISPATCH_ICON: LucideIcon = Truck;
// Kept for demos that want the assistant's open button somewhere else on the page
export { openAssistant };
