/**
 * All scheduling runs on Chennai time (IST), whatever time zone the visitor's phone is in.
 */
import { ORDER } from "../config";

export type Day = { iso: string; y: number; m: number; d: number; weekday: number };
export type Slot = { key: string; start: number; end: number; label: string; available: boolean };

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: ORDER.timezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function nowIST() {
  const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
  const y = +parts.year, m = +parts.month, d = +parts.day;
  return { day: makeDay(y, m, d), minutes: +parts.hour * 60 + +parts.minute };
}

function makeDay(y: number, m: number, d: number): Day {
  const dt = new Date(Date.UTC(y, m - 1, d));
  const Y = dt.getUTCFullYear(), M = dt.getUTCMonth() + 1, D = dt.getUTCDate();
  return { iso: `${Y}-${String(M).padStart(2, "0")}-${String(D).padStart(2, "0")}`, y: Y, m: M, d: D, weekday: dt.getUTCDay() };
}

export const addDays = (day: Day, n: number) => makeDay(day.y, day.m, day.d + n);

const hourLabel = (h: number) => {
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  const ap = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return mm ? `${h12}:${String(mm).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
};
export const slotLabel = (s: { start: number; end: number }) => {
  const a = hourLabel(s.start), b = hourLabel(s.end);
  // "10 – 12 PM" style when both share AM/PM
  return a.slice(-2) === b.slice(-2) ? `${a.slice(0, -3)} – ${b}` : `${a} – ${b}`;
};

export function slotsFor(day: Day, leadDays = 0): Slot[] {
  const now = nowIST();
  const earliest = addDays(now.day, leadDays).iso;
  const isToday = day.iso === now.day.iso;
  const closed = ORDER.closedWeekdays.includes(day.weekday) || day.iso < earliest;
  return ORDER.slots.map((s) => ({
    key: `${s.start}-${s.end}`,
    start: s.start,
    end: s.end,
    label: slotLabel(s),
    available: !closed && (!isToday || s.start * 60 >= now.minutes + ORDER.prepHours * 60),
  }));
}

export function bookableDays(leadDays = 0) {
  const now = nowIST();
  return Array.from({ length: ORDER.bookingWindowDays }, (_, i) => {
    const day = addDays(now.day, i);
    const slots = slotsFor(day, leadDays);
    return { day, slots, open: slots.some((s) => s.available), offset: i };
  });
}

export function dayLabel(day: Day, offset: number) {
  const dt = new Date(Date.UTC(day.y, day.m - 1, day.d));
  const wd = dt.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
  const dm = dt.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
  return { top: offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : wd, bottom: dm, long: `${offset === 0 ? "Today, " : offset === 1 ? "Tomorrow, " : ""}${dt.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}` };
}

/** e.g. "Today, 2 – 4 PM" */
export function nextAvailable(leadDays = 0): string | null {
  for (const b of bookableDays(leadDays)) {
    const s = b.slots.find((x) => x.available);
    if (s) return `${b.offset === 0 ? "Today" : b.offset === 1 ? "Tomorrow" : dayLabel(b.day, b.offset).long}, ${s.label}`;
  }
  return null;
}
