import "../scripts/app";
import QRCode from "qrcode";
import { SITE, ORDER, DELIVERY_AREAS } from "../config";
import { productById } from "../data/catalog";
import { media } from "../templates/partials";
import { $, $$, esc, inr, cleanPhone, setError, store, toast, copyText } from "../scripts/util";
import { wireFields, rememberCustomer } from "../scripts/forms";
import * as cart from "../scripts/cart";
import { bookableDays, dayLabel, type Slot } from "../scripts/time";

type Mode = "pickup" | "delivery";
const saved = store.get<{ mode?: Mode; area?: string; address?: string }>("jc_customer", {});
const state = {
  mode: (saved.mode ?? "pickup") as Mode,
  area: saved.area ?? DELIVERY_AREAS[0].name,
  dayIso: "",
  slot: "",
  orderId: "",
};

const els = {
  wrap: $("[data-checkout]")!,
  empty: $("[data-empty-checkout]")!,
  details: $("[data-step=details]")!,
  pay: $("[data-step=pay]")!,
  done: $("[data-step=done]")!,
  name: $<HTMLInputElement>("#name")!,
  phone: $<HTMLInputElement>("#phone")!,
  note: $<HTMLInputElement>("#note")!,
  area: $<HTMLSelectElement>("#area")!,
  address: $<HTMLTextAreaElement>("#address")!,
  days: $("[data-days]")!,
  slots: $("[data-slots]")!,
  mobileCta: $("[data-mobile-cta]")!,
};

els.area.innerHTML = DELIVERY_AREAS.map((a) => `<option value="${esc(a.name)}">${esc(a.name)} — ${inr(a.fee)}</option>`).join("");
els.area.value = state.area;
els.address.value = saved.address ?? "";
wireFields(els.name, els.phone);

/* ── Summary ── */
function renderSummary() {
  const n = cart.count();
  const empty = n === 0;
  els.empty.hidden = !empty || !els.done.hidden;
  els.wrap.hidden = empty && els.done.hidden;
  els.mobileCta.hidden = empty || !els.pay.hidden || !els.done.hidden;
  if (empty) return;

  $("[data-sum-lines]")!.innerHTML = cart
    .getLines()
    .map((l) => {
      const p = productById(l.id)!;
      return `<li class="flex gap-3">
        <div class="relative w-16 h-16 shrink-0 rounded-xl"><div class="illus-tile absolute inset-0 rounded-xl" style="background:${p.tint}">${media(p, "64px", "sm")}</div><span class="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-ink text-white text-[11px] font-bold grid place-items-center">${l.qty}</span></div>
        <div class="min-w-0 flex-1"><p class="font-semibold leading-tight">${esc(p.name)}</p><p class="text-[13px] text-ink-soft">${esc(cart.describeLine(l).join(" · "))}</p>${l.message ? `<p class="text-[13px]">“${esc(l.message)}”</p>` : ""}</div>
        <p class="font-semibold whitespace-nowrap">${inr(cart.lineTotal(l))}</p>
      </li>`;
    })
    .join("");
  const sub = cart.subtotal();
  const del = cart.deliveryFee(state.area, state.mode);
  const total = sub + del;
  $("[data-sum-sub]")!.textContent = inr(sub);
  $("[data-sum-del]")!.textContent = state.mode === "pickup" ? "Free pickup" : del === 0 ? "Free" : inr(del);
  $("[data-sum-total]")!.textContent = inr(total);
  $("[data-sum-total-top]")!.textContent = inr(total);
  $("[data-sum-count]")!.textContent = `(${n})`;
  $("[data-mobile-total]")!.textContent = inr(total);
  const gap = ORDER.freeDeliveryAbove - sub;
  $("[data-sum-free]")!.textContent =
    state.mode === "delivery" && ORDER.freeDeliveryAbove ? (gap > 0 ? `Add ${inr(gap)} more for free delivery` : "Free delivery unlocked") : "";
}
cart.onCart(() => {
  renderSummary();
  renderDays();
});

$("[data-sum-toggle]")!.addEventListener("click", (e) => {
  const b = e.currentTarget as HTMLElement;
  const body = $("#sumBody")!;
  const open = b.getAttribute("aria-expanded") !== "true";
  b.setAttribute("aria-expanded", String(open));
  body.classList.toggle("max-lg:hidden", !open);
  $("svg:last-child", b)?.classList.toggle("rotate-180", open);
});

/* ── Mode ── */
function setMode(m: Mode) {
  state.mode = m;
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.mode === m)));
  $("[data-delivery-fields]")!.hidden = m !== "delivery";
  $("[data-pickup-note]")!.hidden = m !== "pickup";
  $("[data-when-title]")!.textContent = m === "delivery" ? "Delivery date & time" : "Pickup date & time";
  renderSummary();
}
$$("[data-mode]").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode as Mode)));
els.area.addEventListener("change", () => {
  state.area = els.area.value;
  renderSummary();
});

/* ── Dates & slots (Chennai time) ── */
const leadDays = () => (cart.hasCustom() ? ORDER.customLeadDays : 0);

function renderDays() {
  const days = bookableDays(leadDays());
  if (!days.some((d) => d.day.iso === state.dayIso && d.open)) {
    state.dayIso = days.find((d) => d.open)?.day.iso ?? "";
    state.slot = "";
  }
  els.days.innerHTML = days
    .map((d) => {
      const l = dayLabel(d.day, d.offset);
      return `<button type="button" role="radio" class="opt shrink-0 w-[84px] !px-2 text-center" data-day="${d.day.iso}" aria-checked="${d.day.iso === state.dayIso}" ${d.open ? "" : "disabled"} aria-label="${esc(l.long)}${d.open ? "" : " — no slots"}">
        <span class="block text-[13px] font-semibold ${d.offset < 2 ? "text-berry-600" : "text-ink-soft"}">${l.top}</span>
        <span class="block font-bold">${l.bottom}</span></button>`;
    })
    .join("");
  $$("[data-day]", els.days).forEach((b) =>
    b.addEventListener("click", () => {
      state.dayIso = b.dataset.day!;
      state.slot = "";
      renderDays();
    })
  );
  const lead = leadDays();
  const todayClosed = !days[0].open && lead === 0;
  $("[data-lead-note]")!.textContent = lead
    ? `Your cart has a custom cake, so the earliest date is ${lead === 1 ? "tomorrow" : `in ${lead} days`}.`
    : todayClosed
      ? "Today's slots have closed — the earliest is tomorrow. For something urgent, call us."
      : `Same-day orders need ${ORDER.prepHours} hours' notice.`;
  renderSlots(days.find((d) => d.day.iso === state.dayIso)?.slots ?? []);
}

function renderSlots(slots: Slot[]) {
  if (!slots.find((s) => s.key === state.slot && s.available)) state.slot = slots.find((s) => s.available)?.key ?? "";
  els.slots.innerHTML = slots
    .map(
      (s) =>
        `<button type="button" role="radio" class="opt text-center font-semibold text-[15px]" data-slot="${s.key}" aria-checked="${s.key === state.slot}" ${s.available ? "" : "disabled"}>${esc(s.label)}</button>`
    )
    .join("");
  $$("[data-slot]", els.slots).forEach((b) =>
    b.addEventListener("click", () => {
      state.slot = b.dataset.slot!;
      $$("[data-slot]", els.slots).forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      setError(els.slots, null);
    })
  );
  const unavailable = slots.filter((s) => !s.available).length;
  $("[data-slot-note]")!.textContent = unavailable && unavailable < slots.length ? "Earlier slots today have passed or need more preparation time." : "";
}

/* ── Validation & payment ── */
function validateDetails(): boolean {
  const checks: [HTMLElement, string | null][] = [
    [els.name, els.name.value.trim().length < 2 ? "Please enter your name." : null],
    [els.phone, cleanPhone(els.phone.value) ? null : "Enter a valid 10-digit mobile number."],
    [els.slots, state.dayIso && state.slot ? null : "Please choose a date and time slot."],
  ];
  if (state.mode === "delivery") checks.unshift([els.address, els.address.value.trim().length < 8 ? "Please enter the full delivery address." : null]);
  let first: HTMLElement | null = null;
  for (const [el, msg] of checks) {
    setError(el, msg);
    if (msg && !first) first = el;
  }
  if (first) {
    first.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => (first as HTMLElement).focus?.({ preventScroll: true }), 250);
    toast("Please check the highlighted details");
    return false;
  }
  return true;
}
els.address.addEventListener("input", () => setError(els.address, null));

function selectedSlotLabel() {
  const d = bookableDays(leadDays()).find((x) => x.day.iso === state.dayIso);
  if (!d) return { date: "", slot: "" };
  return { date: dayLabel(d.day, d.offset).long, slot: d.slots.find((s) => s.key === state.slot)?.label ?? "" };
}

function orderMessage(total: number, del: number): string {
  const when = selectedSlotLabel();
  const items = cart.getLines().map((l, i) => {
    const p = productById(l.id)!;
    const extra = [l.message && `Message: “${l.message}”`, l.notes && `Notes: ${l.notes}`].filter(Boolean).map((x) => `   ${x}`);
    return [`${i + 1}. *${p.name}* × ${l.qty} — ${inr(cart.lineTotal(l))}`, `   ${cart.describeLine(l).join(" · ")}`, ...extra].join("\n");
  });
  const line = "──────────────";
  return [
    "🎂 *NEW ORDER — Just Cakes*",
    `Order ID: *${state.orderId}*`,
    line,
    ...items,
    line,
    `*${state.mode === "delivery" ? "Home delivery" : "Store pickup (S. Kolathur)"}*`,
    state.mode === "delivery" ? `Area: ${state.area}\nAddress: ${els.address.value.trim()}` : "",
    `Date: ${when.date}`,
    `Time: ${when.slot}`,
    line,
    `Name: ${els.name.value.trim()}`,
    `Mobile: ${cleanPhone(els.phone.value)}`,
    els.note.value.trim() ? `Note: ${els.note.value.trim()}` : "",
    line,
    `Subtotal: ${inr(cart.subtotal())}`,
    state.mode === "delivery" ? `Delivery: ${del ? inr(del) : "Free"}` : "",
    `*TOTAL PAID: ${inr(total)}* via UPI to ${SITE.upiId}`,
    "",
    "[Attaching UPI payment screenshot]",
  ]
    .filter((x) => x !== "")
    .join("\n");
}

function setProgress(step: 1 | 2 | 3) {
  $$("[data-prog]").forEach((li) => {
    const n = Number(li.dataset.prog);
    const dot = li.querySelector("span")!;
    dot.className = `grid place-items-center w-7 h-7 rounded-full text-[13px] ${n < step ? "bg-wa text-white" : n === step ? "bg-ink text-white" : "bg-white ring-1 ring-line"}`;
    li.classList.toggle("text-ink", n <= step);
    if (n === step) li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });
}

async function toPayment() {
  if (!validateDetails()) return;
  rememberCustomer(els.name.value.trim(), cleanPhone(els.phone.value)!);
  store.set("jc_customer", { ...store.get("jc_customer", {}), mode: state.mode, area: state.area, address: els.address.value.trim() });
  state.orderId = "JC" + Date.now().toString().slice(-6);
  const del = cart.deliveryFee(state.area, state.mode);
  const total = cart.subtotal() + del;

  $$("[data-order-id]").forEach((e) => (e.textContent = state.orderId));
  $("[data-pay-total]")!.textContent = inr(total);
  $("[data-upi-id]")!.textContent = SITE.upiId;
  // "@" in the UPI ID stays unencoded: some UPI apps reject "%40" in pa
  const upi = `upi://pay?pa=${SITE.upiId}&pn=${encodeURIComponent(SITE.upiPayeeName)}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent(`Just Cakes ${state.orderId}`)}`;
  $<HTMLAnchorElement>("[data-upi-link]")!.href = upi;
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(orderMessage(total, del))}`;
  $$<HTMLAnchorElement>("[data-send-wa]").forEach((a) => (a.href = wa));
  try {
    $("[data-qr]")!.innerHTML = await QRCode.toString(upi, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#22131A", light: "#FFFFFF" } });
  } catch {
    $("[data-qr]")!.innerHTML = `<p class="text-center text-[13px] text-ink-soft p-3">Use the UPI ID to pay</p>`;
  }
  els.details.hidden = true;
  els.pay.hidden = false;
  $("[data-cta-wrap]")!.classList.add("!hidden");
  setProgress(2);
  renderSummary();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$$("[data-continue]").forEach((b) => b.addEventListener("click", toPayment));
$("[data-back]")!.addEventListener("click", () => {
  els.pay.hidden = true;
  els.details.hidden = false;
  $("[data-cta-wrap]")!.classList.remove("!hidden");
  setProgress(1);
  renderSummary();
});

$("[data-copy-upi]")!.addEventListener("click", async (e) => {
  const b = e.currentTarget as HTMLElement;
  const ok = await copyText(SITE.upiId);
  toast(ok ? `Copied ${SITE.upiId}` : `UPI ID: ${SITE.upiId}`);
  if (ok) {
    b.querySelector("span")!.textContent = "Copied";
    window.setTimeout(() => (b.querySelector("span")!.textContent = "Copy"), 2000);
  }
});

$("[data-send-wa]", els.pay)!.addEventListener("click", () => {
  // The link itself opens WhatsApp; show the confirmation step alongside it.
  window.setTimeout(() => {
    els.pay.hidden = true;
    els.done.hidden = false;
    setProgress(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 400);
});
$("[data-finish]")!.addEventListener("click", () => {
  cart.clearCart();
  location.href = "index.html";
});

/* ── Init ── */
setMode(state.mode);
renderDays();
renderSummary();
setProgress(1);
