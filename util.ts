import { SITE } from "../config";

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export const store = {
  get<T>(k: string, fallback: T): T {
    try {
      const v = localStorage.getItem(k);
      return v ? (JSON.parse(v) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* storage unavailable (private mode) — app still works */
    }
  },
};

export const waHref = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Opens a link in a new tab from a user gesture (more reliable than window.open in in-app browsers). */
export function openExternal(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

let toastTimer = 0;
export function toast(msg: string) {
  const t = $(".toast");
  const txt = $("[data-toast-text]");
  if (!t || !txt) return;
  txt.textContent = msg;
  t.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove("show"), 2600);
}

/** Indian mobile numbers: accepts +91 / 0 prefixes and spaces */
export function cleanPhone(v: string): string | null {
  let d = String(v || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

/** Marks a field invalid and shows its message; returns false for chaining */
export function setError(el: HTMLElement | null, msg: string | null): boolean {
  if (!el) return !msg;
  const id = (el.id || el.dataset.errId || "f") + "-err";
  let p = document.getElementById(id);
  if (msg) {
    el.setAttribute("aria-invalid", "true");
    if (!p) {
      p = document.createElement("p");
      p.id = id;
      p.className = "error";
      p.setAttribute("role", "alert");
      (el.closest("[data-field]") ?? el.parentElement)!.appendChild(p);
    }
    p.textContent = msg;
    el.setAttribute("aria-describedby", id);
    return false;
  }
  el.removeAttribute("aria-invalid");
  p?.remove();
  return true;
}

export async function copyText(t: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = t;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

/* ── Layer manager: one overlay shared by drawers & sheets, with focus trap ── */
let openLayer: HTMLElement | null = null;
let lastFocus: HTMLElement | null = null;

export function openLayerEl(el: HTMLElement) {
  if (openLayer && openLayer !== el) closeLayer(true);
  const overlay = $("[data-overlay]")!;
  lastFocus = document.activeElement as HTMLElement;
  overlay.hidden = false;
  el.hidden = false;
  document.body.classList.add("locked");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    overlay.classList.add("open");
    el.classList.add("open");
  }));
  openLayer = el;
  $$('[aria-controls="' + el.id + '"]').forEach((b) => b.setAttribute("aria-expanded", "true"));
  window.setTimeout(() => {
    const f = el.querySelector<HTMLElement>("[data-autofocus]") ?? el.querySelector<HTMLElement>("button, a[href], input");
    f?.focus({ preventScroll: true });
  }, 320);
}

export function closeLayer(instant = false) {
  if (!openLayer) return;
  const el = openLayer;
  const overlay = $("[data-overlay]")!;
  overlay.classList.remove("open");
  el.classList.remove("open");
  openLayer = null;
  $$('[aria-controls="' + el.id + '"]').forEach((b) => b.setAttribute("aria-expanded", "false"));
  const done = () => {
    if (openLayer !== el) el.hidden = true;
    if (openLayer) return;
    overlay.hidden = true;
    document.body.classList.remove("locked");
  };
  if (instant) {
    el.hidden = true;
  } else window.setTimeout(done, 300);
  if (!instant) lastFocus?.focus?.({ preventScroll: true });
}

export const currentLayer = () => openLayer;

document.addEventListener("keydown", (e) => {
  if (!openLayer) return;
  if (e.key === "Escape") closeLayer();
  if (e.key === "Tab") {
    const f = $$<HTMLElement>("button:not([disabled]), a[href], input:not([disabled]), textarea, select", openLayer).filter(
      (x) => x.offsetParent !== null
    );
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) {
      e.preventDefault();
      f[f.length - 1].focus();
    } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
      e.preventDefault();
      f[0].focus();
    }
  }
});
