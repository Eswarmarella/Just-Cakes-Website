import { $, $$, cleanPhone, setError, store, toast } from "./util";

/** Radio-style button groups: <div data-choice="name"><button data-value=".."> */
export function choiceGroups(root: ParentNode = document) {
  const values: Record<string, string> = {};
  $$("[data-choice]", root).forEach((g) => {
    const name = g.dataset.choice!;
    const btns = $$("[data-value]", g);
    values[name] = btns.find((b) => b.getAttribute("aria-checked") === "true")?.dataset.value ?? "";
    btns.forEach((b) =>
      b.addEventListener("click", () => {
        btns.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
        values[name] = b.dataset.value!;
      })
    );
  });
  return values;
}

/** Validates required name/phone/text fields; focuses the first problem. */
export function validate(rules: [HTMLInputElement | HTMLTextAreaElement | null, "name" | "phone" | "text" | "date"][]): boolean {
  let first: HTMLElement | null = null;
  for (const [el, kind] of rules) {
    if (!el) continue;
    const v = el.value.trim();
    let msg: string | null = null;
    if (kind === "name" && v.length < 2) msg = "Please enter your name.";
    if (kind === "phone" && !cleanPhone(v)) msg = "Enter a valid 10-digit mobile number.";
    if (kind === "text" && v.length < 3) msg = "Please add a few details.";
    if (kind === "date" && !v) msg = "Please choose a date.";
    setError(el, msg);
    if (msg && !first) first = el;
  }
  if (first) {
    first.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => first!.focus({ preventScroll: true }), 250);
    toast("Please check the highlighted fields");
    return false;
  }
  return true;
}

/** Clears errors as the user types, and pre-fills saved name/phone */
export function wireFields(nameEl: HTMLInputElement | null, phoneEl: HTMLInputElement | null) {
  const saved = store.get<{ name?: string; phone?: string }>("jc_customer", {});
  if (nameEl && !nameEl.value) nameEl.value = saved.name ?? "";
  if (phoneEl && !phoneEl.value) phoneEl.value = saved.phone ?? "";
  $$<HTMLInputElement>("input, textarea, select").forEach((el) =>
    el.addEventListener("input", () => el.getAttribute("aria-invalid") && setError(el, null))
  );
}
export function rememberCustomer(name: string, phone: string) {
  const prev = store.get<Record<string, string>>("jc_customer", {});
  store.set("jc_customer", { ...prev, name, phone });
}

export const prettyDate = (iso: string) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

export { $ };
