// The accent is a setting: one hex in, every shade the kit needs out, with the text colours chosen by contrast.
// Pure functions (no React, no DOM until applyAccent), so the token script and the static guide use this same file.

export type AccentShades = {
  /** The client's colour itself: buttons, selected states, chart lines */
  accent: string;
  hover: string;
  /** Text and icons on the soft fill; strong borders */
  deep: string;
  /** Tinted fills: icon tiles, selected chips */
  soft: string;
  /** The faintest fill: a selected table row */
  tint: string;
  /** Text on the accent (white, or ink for a pale colour) */
  on: string;
  /** Links, accent text and the focus ring on white: the accent itself, or a darker step when it's too pale */
  text: string;
  /** Lines and fills that must show on white (progress, timelines, switches, chart lines, tab underlines): 3:1 */
  line: string;
};

export type AccentPreset = { id: string; label: string; hex: string };

/** Evergreen is ours and the default. The others are plain starting points for a demo, not anyone's brand. */
export const ACCENT_PRESETS: AccentPreset[] = [
  { id: "evergreen", label: "Evergreen", hex: "#0F7B55" },
  { id: "ocean", label: "Ocean", hex: "#1D5FD1" },
  { id: "violet", label: "Violet", hex: "#6D28D9" },
  { id: "teal", label: "Teal", hex: "#0E7C86" },
  { id: "graphite", label: "Graphite", hex: "#26272B" },
];

export const INK = "#121317";
export const WHITE = "#FFFFFF";
/** The kit's canvas, the lightest background accent text sits on */
export const CANVAS = "#F4F5F7";

type RGB = [number, number, number];

export function parseHex(hex: string): RGB | null {
  const m = hex.trim().replace(/^#/, "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as RGB;
}

export function toHex([r, g, b]: RGB): string {
  return "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("").toUpperCase();
}

/** Mixes `a` towards `b` by `t` (0 = a, 1 = b), in sRGB */
export function mix(a: string, b: string, t: number): string {
  const x = parseHex(a), y = parseHex(b);
  if (!x || !y) return a;
  return toHex([0, 1, 2].map((i) => x[i] + (y[i] - x[i]) * t) as RGB);
}

export function luminance(hex: string): number {
  const c = parseHex(hex);
  if (!c) return 0;
  const [r, g, b] = c.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio, 1 to 21 */
export function contrast(a: string, b: string): number {
  const la = luminance(a), lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Darkens `hex` towards ink in small steps until it reaches `ratio` against `bg` */
function darkenUntil(hex: string, bg: string, ratio: number): string {
  let out = hex;
  for (let t = 0.06; contrast(out, bg) < ratio && t <= 1; t += 0.06) out = mix(hex, INK, t);
  return out;
}

export function deriveAccent(input: string): AccentShades {
  const accent = toHex(parseHex(input) ?? parseHex(ACCENT_PRESETS[0].hex)!);
  const l = luminance(accent);
  // Text on the accent: whichever of white and ink reads better
  const on = contrast(WHITE, accent) >= contrast(INK, accent) ? WHITE : INK;
  // Hover goes darker, except for near-black accents, which go lighter so the change shows
  const hover = l < 0.03 ? mix(accent, WHITE, 0.16) : mix(accent, INK, 0.14);
  const soft = mix(accent, WHITE, 0.88);
  const tint = mix(accent, WHITE, 0.94);
  // Deep text must read on its own soft fill (AA, 4.5:1)
  const deep = darkenUntil(mix(accent, INK, 0.3), soft, 4.5);
  // Links and the focus ring must read on the canvas
  const text = darkenUntil(accent, CANVAS, 4.5);
  // Graphics need 3:1 against white (WCAG 1.4.11), so a pale accent draws its lines a step darker
  const line = darkenUntil(accent, WHITE, 3);
  return { accent, hover, deep, soft, tint, on, text, line };
}

/** CSS custom properties for a set of shades (the names theme.css maps to Tailwind colours) */
export function accentVars(s: AccentShades): Record<string, string> {
  return {
    "--sx-accent": s.accent,
    "--sx-accent-hover": s.hover,
    "--sx-accent-deep": s.deep,
    "--sx-accent-soft": s.soft,
    "--sx-accent-tint": s.tint,
    "--sx-on-accent": s.on,
    "--sx-accent-text": s.text,
    "--sx-accent-line": s.line,
  };
}

/** Sets the accent on the page (or on one element, to theme a single region). Browser only. */
export function applyAccent(hex: string, el?: HTMLElement): AccentShades {
  const s = deriveAccent(hex);
  const target = el ?? document.documentElement;
  for (const [k, v] of Object.entries(accentVars(s))) target.style.setProperty(k, v);
  return s;
}

function hueSat(hex: string): [number, number] {
  const [r, g, b] = (parseHex(hex) ?? [0, 0, 0]).map((v) => v / 255) as RGB;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s];
}

/** The fixed status colours (tokens.css), to warn when a client's accent sits too close to one */
export const STATUS_HEX = { success: "#13804B", warning: "#B45309", error: "#C9302C", info: "#2459C6" } as const;

/** A plain-words check for the demo controls: what the accent does to text, and whether it looks like a status */
export function accentReport(hex: string): { onAccent: number; onCanvas: number; textAdjusted: boolean; lineAdjusted: boolean; nearStatus: keyof typeof STATUS_HEX | null } {
  const s = deriveAccent(hex);
  const [h, sat] = hueSat(s.accent);
  let nearStatus: keyof typeof STATUS_HEX | null = null;
  if (sat > 0.3)
    for (const [k, v] of Object.entries(STATUS_HEX) as [keyof typeof STATUS_HEX, string][]) {
      const d = Math.abs(h - hueSat(v)[0]);
      if (Math.min(d, 360 - d) < 18) nearStatus = k;
    }
  return { onAccent: contrast(s.on, s.accent), onCanvas: contrast(s.accent, CANVAS), textAdjusted: s.text !== s.accent, lineAdjusted: s.line !== s.accent, nearStatus };
}
