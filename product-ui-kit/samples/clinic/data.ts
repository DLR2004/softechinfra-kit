// Sample data for the clinic front desk. Every name, time and figure here is made up for the demo; the screen labels
// them "Sample". No real patients, clinicians or clinics.

export type ApptStatus = "done" | "with" | "waiting" | "booked" | "late" | "no-show";
export type Clinician = { id: string; name: string; short: string; role: string; room: string };
export type Appt = {
  id: string;
  time: string; // "09:20"
  minutes: number;
  patient: string;
  age: number;
  reason: string;
  clinician: string; // Clinician id
  status: ApptStatus;
  arrived?: string; // "10:28"
  firstVisit?: boolean;
  note?: string;
};

export const NOW = "10:40"; // the sample day's "now"
export const DAY = "Tuesday · sample day";

export const CLINICIANS: Clinician[] = [
  { id: "rao", name: "Dr Meera Rao", short: "Dr Rao", role: "GP", room: "Room 1" },
  { id: "okafor", name: "Dr Daniel Okafor", short: "Dr Okafor", role: "GP", room: "Room 2" },
  { id: "lim", name: "Nurse Grace Lim", short: "Nurse Lim", role: "Practice nurse", room: "Room 3" },
];

export const APPTS: Appt[] = [
  { id: "a1", time: "09:00", minutes: 15, patient: "Ana Pereira", age: 34, reason: "Follow-up, blood pressure", clinician: "rao", status: "done", arrived: "08:52" },
  { id: "a2", time: "09:00", minutes: 20, patient: "Tom Becker", age: 61, reason: "Diabetes review", clinician: "lim", status: "done", arrived: "08:55" },
  { id: "a3", time: "09:15", minutes: 15, patient: "Leila Haddad", age: 27, reason: "Sore throat", clinician: "okafor", status: "done", arrived: "09:10" },
  { id: "a4", time: "09:30", minutes: 15, patient: "Sam Whitaker", age: 45, reason: "Back pain", clinician: "rao", status: "no-show", note: "Second missed visit this year" },
  { id: "a5", time: "09:45", minutes: 30, patient: "Priya Nair", age: 39, reason: "New patient check", clinician: "okafor", status: "done", arrived: "09:38", firstVisit: true },
  { id: "a6", time: "10:00", minutes: 20, patient: "Jonas Lund", age: 72, reason: "Flu vaccination", clinician: "lim", status: "done", arrived: "09:57" },
  { id: "a7", time: "10:15", minutes: 15, patient: "Chloe Martin", age: 8, reason: "Ear pain", clinician: "rao", status: "done", arrived: "10:09", note: "Comes with a parent" },
  { id: "a8", time: "10:30", minutes: 15, patient: "Kofi Mensah", age: 52, reason: "Test results", clinician: "okafor", status: "with", arrived: "10:24" },
  { id: "a9", time: "10:30", minutes: 15, patient: "Elena Rossi", age: 30, reason: "Skin rash", clinician: "rao", status: "with", arrived: "10:21" },
  { id: "a10", time: "10:40", minutes: 20, patient: "Hiro Tanaka", age: 66, reason: "Wound dressing", clinician: "lim", status: "waiting", arrived: "10:28" },
  { id: "a11", time: "10:45", minutes: 15, patient: "Fatima Ali", age: 41, reason: "Migraine", clinician: "rao", status: "waiting", arrived: "10:35" },
  { id: "a12", time: "10:45", minutes: 30, patient: "Lucas Silva", age: 23, reason: "New patient check", clinician: "okafor", status: "waiting", arrived: "10:38", firstVisit: true },
  { id: "a13", time: "11:00", minutes: 15, patient: "Grace Owens", age: 57, reason: "Medication review", clinician: "rao", status: "late", note: "Called: running 10 minutes late" },
  { id: "a14", time: "11:15", minutes: 15, patient: "Ravi Kapoor", age: 48, reason: "Follow-up, asthma", clinician: "okafor", status: "booked" },
  { id: "a15", time: "11:20", minutes: 20, patient: "Mia Novak", age: 2, reason: "Child immunisation", clinician: "lim", status: "booked" },
  { id: "a16", time: "11:30", minutes: 15, patient: "Oliver Grant", age: 36, reason: "Knee injury", clinician: "rao", status: "booked" },
  { id: "a17", time: "11:45", minutes: 15, patient: "Yusuf Demir", age: 64, reason: "Blood test", clinician: "lim", status: "booked" },
  { id: "a18", time: "12:00", minutes: 15, patient: "Isla Fraser", age: 29, reason: "Contraception advice", clinician: "okafor", status: "booked" },
  { id: "a19", time: "12:15", minutes: 15, patient: "Noah Brooks", age: 11, reason: "Asthma check", clinician: "rao", status: "booked" },
  { id: "a20", time: "12:30", minutes: 30, patient: "Amara Obi", age: 44, reason: "New patient check", clinician: "okafor", status: "booked", firstVisit: true },
];

/** Arrivals per half hour, 08:30 to 10:30 (sample) */
export const ARRIVALS = [2, 3, 2, 4, 3, 5];

export const STATUS_LABEL: Record<ApptStatus, string> = {
  done: "Seen",
  with: "With clinician",
  waiting: "Waiting",
  booked: "Booked",
  late: "Running late",
  "no-show": "Didn't arrive",
};

export const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h! * 60 + m!;
};
/** Minutes waited so far, at the sample "now" */
export const waited = (a: Appt) => (a.arrived ? Math.max(0, toMin(NOW) - toMin(a.arrived)) : 0);
