// Sample data for the class register. Pupils, teachers, the class and the timetable are made up for the demo, and
// the screen labels them "Sample". First names and an initial only, as a register would show on a phone.

export type Mark = "present" | "late" | "absent" | null;
export type Pupil = { id: string; name: string; note?: string; lateThisWeek?: number };

export const DAY = "Monday · sample day";
export const CLASS = "Year 7 · Class 7B";
export const TEACHER = "Ms Hannah Clarke";

export const PUPILS: Pupil[] = [
  { id: "p1", name: "Aarav S." },
  { id: "p2", name: "Abigail T." },
  { id: "p3", name: "Ben O." },
  { id: "p4", name: "Chen W." },
  { id: "p5", name: "Daisy M.", lateThisWeek: 1 },
  { id: "p6", name: "Ethan R." },
  { id: "p7", name: "Freya L." },
  { id: "p8", name: "George A." },
  { id: "p9", name: "Hana Y." },
  { id: "p10", name: "Isaac P.", note: "Dentist at 10:00, back for period 3" },
  { id: "p11", name: "Jade K." },
  { id: "p12", name: "Kai W.", lateThisWeek: 2 },
  { id: "p13", name: "Lily H." },
  { id: "p14", name: "Mateo G." },
  { id: "p15", name: "Nadia F." },
  { id: "p16", name: "Omar B." },
  { id: "p17", name: "Poppy E." },
  { id: "p18", name: "Quinn D." },
  { id: "p19", name: "Rosa V." },
  { id: "p20", name: "Sami N." },
  { id: "p21", name: "Tara J." },
  { id: "p22", name: "Umar Z." },
  { id: "p23", name: "Vera C." },
  { id: "p24", name: "Will F." },
  { id: "p25", name: "Ximena R." },
  { id: "p26", name: "Yusuf A." },
  { id: "p27", name: "Zara P." },
  { id: "p28", name: "Zoe M." },
];

/** Where the register starts: most already marked by the class's tap-in, a few left for the teacher */
export const START: Record<string, Mark> = Object.fromEntries(PUPILS.map((p) => [p.id, "present" as Mark]));
for (const id of ["p5", "p12", "p19", "p26"]) START[id] = null;
START.p10 = "absent";

export const TIMETABLE = [
  { period: "Registration", time: "08:40", subject: "Class 7B", room: "Room 12", now: true },
  { period: "Period 1", time: "09:00", subject: "Maths · 7B", room: "Room 12" },
  { period: "Period 2", time: "10:00", subject: "Free period", room: "" },
  { period: "Break", time: "11:00", subject: "Playground duty", room: "East yard" },
  { period: "Period 3", time: "11:20", subject: "Maths · 8A", room: "Room 12" },
  { period: "Lunch", time: "12:20", subject: "", room: "" },
  { period: "Period 4", time: "13:10", subject: "Maths · 9C", room: "Room 14" },
];

export const LATE_REASONS = ["Transport", "Appointment", "Overslept", "No reason given", "Other"];
