import { ORDER, ADDONS, DELIVERY_AREAS } from "../config";
import { productById, isCake, type Product } from "../data/catalog";
import { store } from "./util";

export type Line = {
  key: string;
  id: string;
  size: string;
  eggless: boolean;
  message: string;
  notes: string;
  addons: string[];
  qty: number;
};

const KEY = "jc_cart_v1";
let lines: Line[] = store.get<Line[]>(KEY, []).filter((l) => productById(l.id) && productById(l.id)!.sizes.some((s) => s.key === l.size));
const listeners = new Set<() => void>();

const save = () => {
  store.set(KEY, lines);
  listeners.forEach((f) => f());
};
export const onCart = (f: () => void) => listeners.add(f);
export const getLines = () => lines;

export function egglessExtra(p: Product, sizeKey: string): number {
  const s = p.sizes.find((x) => x.key === sizeKey);
  if (!s || !p.eggless) return 0;
  return Math.max(20, Math.round((s.kg * ORDER.egglessPerKg) / 5) * 5);
}

export function unitPrice(l: Omit<Line, "key" | "qty">): number {
  const p = productById(l.id);
  if (!p) return 0;
  const s = p.sizes.find((x) => x.key === l.size);
  const add = l.addons.reduce((sum, a) => sum + (ADDONS.find((x) => x.id === a)?.price ?? 0), 0);
  return (s?.price ?? 0) + (l.eggless ? egglessExtra(p, l.size) : 0) + add;
}

export const lineTotal = (l: Line) => unitPrice(l) * l.qty;
export const subtotal = () => lines.reduce((s, l) => s + lineTotal(l), 0);
export const count = () => lines.reduce((s, l) => s + l.qty, 0);
export const hasCustom = () => lines.some((l) => productById(l.id)?.custom);

export function addLine(l: Omit<Line, "key">) {
  const key = [l.id, l.size, l.eggless, l.message, l.notes, [...l.addons].sort().join("+")].join("|");
  const found = lines.find((x) => x.key === key);
  if (found) found.qty = Math.min(20, found.qty + l.qty);
  else lines.push({ ...l, key });
  save();
}
export function setQty(key: string, qty: number) {
  lines = qty <= 0 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(20, qty) } : l));
  save();
}
export function clearCart() {
  lines = [];
  save();
}

export function deliveryFee(areaName: string | null, mode: "pickup" | "delivery"): number {
  if (mode === "pickup") return 0;
  if (ORDER.freeDeliveryAbove && subtotal() >= ORDER.freeDeliveryAbove) return 0;
  return DELIVERY_AREAS.find((a) => a.name === areaName)?.fee ?? 0;
}

export function describeLine(l: Line): string[] {
  const p = productById(l.id)!;
  const s = p.sizes.find((x) => x.key === l.size)!;
  const out = [`${s.label}${isCake(p) ? ` (${s.sub.toLowerCase()})` : ""}`, l.eggless ? "Eggless" : p.eggless ? "With egg" : ""];
  if (l.addons.length) out.push(l.addons.map((a) => ADDONS.find((x) => x.id === a)?.name).filter(Boolean).join(", "));
  return out.filter(Boolean);
}

// keep tabs in sync
window.addEventListener("storage", (e) => {
  if (e.key === KEY) {
    lines = store.get<Line[]>(KEY, []);
    listeners.forEach((f) => f());
  }
});
