/** Shared behaviour for every page: navigation, cart drawer, product customiser, floating actions. */
import "../styles/main.css";
import { ADDONS, ORDER } from "../config";
import { productById, isCake, type Product } from "../data/catalog";
import { illustrate } from "../templates/illustrations";
import { media } from "../templates/partials";
import { icon } from "../templates/icons";
import { $, $$, esc, inr, toast, openLayerEl, closeLayer, currentLayer } from "./util";
import * as cart from "./cart";
import { nextAvailable } from "./time";

document.documentElement.classList.remove("no-js");

/* ── Photos: fade in when loaded, remove if blocked or broken (illustration stays) ── */
export function wirePhotos(root: ParentNode = document) {
  $$<HTMLImageElement>("img.jc-photo", root).forEach((img) => {
    if (img.dataset.wired) return;
    img.dataset.wired = "1";
    const ok = () => img.classList.add("is-loaded");
    const fail = () => img.remove();
    if (img.complete) (img.naturalWidth > 0 ? ok : fail)();
    else {
      img.addEventListener("load", ok, { once: true });
      img.addEventListener("error", fail, { once: true });
    }
  });
}
wirePhotos();
new MutationObserver(() => wirePhotos()).observe(document.body, { childList: true, subtree: true });

/* ── Header: shadow on scroll, dropdown menus ── */
const headerEl = $("[data-header]");
const onScroll = () => headerEl?.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const dds = $$("[data-dropdown]");
const closeDd = (except?: Element) =>
  dds.forEach((d) => {
    if (d === except) return;
    $("[data-dd-panel]", d)!.hidden = true;
    $("[data-dd-toggle]", d)!.setAttribute("aria-expanded", "false");
  });
dds.forEach((d) => {
  const btn = $("[data-dd-toggle]", d)!;
  const panel = $("[data-dd-panel]", d)!;
  const open = () => {
    closeDd(d);
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
  };
  let t = 0;
  btn.addEventListener("click", () => (panel.hidden ? open() : closeDd()));
  d.addEventListener("mouseenter", () => {
    if (!matchMedia("(hover: hover)").matches) return;
    clearTimeout(t);
    open();
  });
  d.addEventListener("mouseleave", () => {
    if (!matchMedia("(hover: hover)").matches) return;
    t = window.setTimeout(() => closeDd(), 160);
  });
  d.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDd();
      btn.focus();
    }
  });
  d.addEventListener("focusout", (e) => {
    if (!d.contains(e.relatedTarget as Node)) closeDd();
  });
});
document.addEventListener("click", (e) => {
  if (!(e.target as Element).closest("[data-dropdown]")) closeDd();
});

/* ── Year, next slot ── */
$$("[data-year]").forEach((e) => (e.textContent = String(new Date().getFullYear())));
const next = nextAvailable();
$$("[data-next-slot] span").forEach((e) => (e.textContent = next ? `Next available slot: ${next}` : "Order ahead for your date"));
$$("[data-next-slot-text]").forEach((e) => (e.textContent = next ?? "Pick your date at checkout"));

/* ── Mobile nav ── */
$$("[data-open-nav]").forEach((b) => b.addEventListener("click", () => openLayerEl($("#mobileNav")!)));

/* ── Cart drawer ── */
const drawer = $("#cartDrawer")!;
$$("[data-open-cart]").forEach((b) => b.addEventListener("click", () => openLayerEl(drawer)));

document.addEventListener("click", (e) => {
  const t = e.target as HTMLElement;
  if (t.closest("[data-close]") || t.matches("[data-overlay]")) {
    closeLayer();
    return;
  }
  const c = t.closest<HTMLElement>("[data-customize]");
  if (c) {
    e.preventDefault();
    openProduct(c.dataset.customize!);
  }
});

function renderCart() {
  const n = cart.count();
  const sub = cart.subtotal();
  $$("[data-cart-count]").forEach((e) => {
    e.textContent = String(n);
    e.hidden = n === 0;
  });
  const onCheckout = document.body.dataset.page === "checkout";
  const bar = $("[data-bottom-bar]");
  if (bar) {
    bar.hidden = onCheckout;
    document.body.classList.toggle("has-bottom-bar", !onCheckout);
    $("[data-bar-order]", bar)!.hidden = n > 0;
    $("[data-bar-cart]", bar)!.hidden = n === 0;
    $("[data-cart-bar-count]", bar)!.textContent = `Cart (${n})`;
    $("[data-cart-bar-total]", bar)!.textContent = inr(sub);
  }
  const box = $("[data-cart-lines]");
  if (!box) return;
  const footer = $("[data-cart-footer]")!;
  footer.hidden = n === 0;
  if (!n) {
    box.innerHTML = `<div class="h-full grid place-items-center text-center py-10">
      <div><div class="mx-auto w-40">${illustrate({ kind: "cake", sponge: "#FFF4E6", top: "#FFFFFF", topping: "cherries", band: "#F7B8C8" }, "e")}</div>
      <p class="mt-4 text-xl font-display font-bold">Your cart is empty</p><p class="text-ink-soft mt-1">Let's find something to celebrate with.</p>
      <a href="menu.html" class="btn btn-primary mt-5">Browse the menu</a></div></div>`;
    return;
  }
  box.innerHTML = `<ul class="space-y-3">${cart
    .getLines()
    .map((l) => {
      const p = productById(l.id)!;
      return `<li class="flex gap-3 rounded-2xl ring-1 ring-line p-3">
        <div class="illus-tile relative w-20 h-20 shrink-0 rounded-xl" style="background:${p.tint}">${media(p, "80px", "cl")}</div>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2"><p class="font-bold leading-tight">${esc(p.name)}</p><p class="font-bold whitespace-nowrap">${inr(cart.lineTotal(l))}</p></div>
          <p class="text-[13px] text-ink-soft mt-0.5">${esc(cart.describeLine(l).join(" · "))}</p>
          ${l.message ? `<p class="text-[13px] mt-0.5">“${esc(l.message)}”</p>` : ""}
          <div class="mt-2 flex items-center gap-2">
            <div class="inline-flex items-center rounded-full ring-1 ring-line">
              <button type="button" class="w-9 h-9 grid place-items-center rounded-full hover:bg-berry-50" data-qty="${esc(l.key)}" data-delta="-1" aria-label="Decrease quantity">${icon(l.qty === 1 ? "trash" : "minus", "w-4 h-4")}</button>
              <span class="w-7 text-center font-semibold" aria-live="polite">${l.qty}</span>
              <button type="button" class="w-9 h-9 grid place-items-center rounded-full hover:bg-berry-50" data-qty="${esc(l.key)}" data-delta="1" aria-label="Increase quantity">${icon("plus", "w-4 h-4")}</button>
            </div>
          </div>
        </div>
      </li>`;
    })
    .join("")}</ul>`;
  const note = $("[data-free-delivery-note]")!;
  const gap = ORDER.freeDeliveryAbove - sub;
  note.textContent = ORDER.freeDeliveryAbove ? (gap > 0 ? `Add ${inr(gap)} more for free home delivery.` : "You've unlocked free home delivery.") : "";
  $("[data-cart-subtotal]")!.textContent = inr(sub);
}
document.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-qty]");
  if (!b) return;
  const l = cart.getLines().find((x) => x.key === b.dataset.qty);
  if (l) cart.setQty(l.key, l.qty + Number(b.dataset.delta));
});
cart.onCart(renderCart);
renderCart();

/* ── Product customiser sheet ── */
const sheet = $("#productSheet")!;
type Draft = { id: string; size: string; eggless: boolean; addons: Set<string>; qty: number };
let draft: Draft | null = null;

function openProduct(id: string) {
  const p = productById(id);
  if (!p) return;
  draft = { id, size: p.sizes[Math.min(p.custom ? 1 : 0, p.sizes.length - 1)].key, eggless: false, addons: new Set(), qty: 1 };
  sheet.innerHTML = sheetHTML(p);
  bindSheet(p);
  updateSheet(p);
  openLayerEl(sheet);
}

function sheetHTML(p: Product): string {
  const showAddons = isCake(p) || p.id === "bento-cake";
  return `
  <div class="md:hidden flex justify-center pt-2.5 pb-1 shrink-0"><span class="w-10 h-1.5 rounded-full bg-line"></span></div>
  <button type="button" class="absolute top-3 right-3 z-10 grid place-items-center w-11 h-11 rounded-full bg-white/90 shadow-card hover:bg-white" aria-label="Close" data-close>${icon("x", "w-5 h-5")}</button>
  <div class="scroll-area flex-1 md:grid md:grid-cols-[0.95fr_1.05fr] min-h-0">
    <div class="illus-tile aspect-[16/10] md:aspect-auto md:min-h-full md:sticky md:top-0" style="background:${p.tint}">
      ${media(p, "(min-width: 768px) 440px, 100vw", "ps")}
    </div>
    <div class="p-5 md:p-8 space-y-6">
      <div>
        <div class="flex flex-wrap gap-1.5 mb-2">${p.badge ? `<span class="pill bg-berry-50 text-berry-600">${esc(p.badge)}</span>` : ""}${p.eggless ? `<span class="pill bg-[#E9F7EE] text-wa-600">${icon("leaf", "w-3.5 h-3.5")}Eggless available</span>` : ""}</div>
        <h2 id="psTitle" class="text-[28px] md:text-[32px] font-bold leading-tight pr-10">${esc(p.name)}</h2>
        <p class="mt-2 text-ink-soft leading-relaxed">${esc(p.desc)}</p>
        ${p.custom ? `<p class="mt-3 flex gap-2 rounded-2xl bg-gold-50 px-4 py-3 text-[14px]">${icon("info", "w-5 h-5 shrink-0 text-[#B7791F]")}<span>Needs ${ORDER.customLeadDays} day${ORDER.customLeadDays === 1 ? "" : "s"}' notice. We'll confirm the design and final price on WhatsApp.</span></p>` : ""}
      </div>

      <fieldset>
        <legend class="label">${isCake(p) ? "Weight" : "Quantity"}</legend>
        <div class="grid grid-cols-2 ${p.sizes.length > 2 ? "sm:grid-cols-4" : ""} gap-2" role="radiogroup">
          ${p.sizes.map((s) => `<button type="button" role="radio" class="opt" data-size="${s.key}" aria-checked="false"><span class="block font-bold">${esc(s.label)}</span><span class="block text-[13px] text-ink-soft">${esc(s.sub)}</span><span class="block text-[15px] font-bold mt-1">${inr(s.price)}</span></button>`).join("")}
        </div>
      </fieldset>

      ${p.eggless ? `
      <div class="flex items-center justify-between gap-4 rounded-2xl ring-1 ring-line px-4 py-3">
        <div><p class="font-semibold">Make it eggless</p><p class="text-[13px] text-ink-soft" data-egg-note></p></div>
        <button type="button" role="switch" aria-checked="false" class="switch" data-eggless aria-label="Make it eggless"></button>
      </div>` : ""}

      ${p.message ? `
      <div data-field>
        <label for="psMsg" class="label">Message on the cake <span class="font-normal text-ink-soft">(optional)</span></label>
        <input id="psMsg" class="field" maxlength="40" placeholder="Happy Birthday Aarav!" autocomplete="off">
        <p class="hint text-right"><span data-msg-count>0</span>/40</p>
      </div>` : ""}

      <div>
        <label for="psNotes" class="label">${p.custom ? "Describe your design" : "Notes for the baker"} <span class="font-normal text-ink-soft">${p.custom ? "" : "(optional)"}</span></label>
        <textarea id="psNotes" class="field" rows="3" placeholder="${p.custom ? "Theme, colours, characters, reference photo idea…" : p.unit ? "Flavours, packing as gifts…" : "Less sweet, colour of cream, candle placement…"}"></textarea>
        ${p.custom || p.id === "photo-cake" ? `<p class="hint">You can send reference photos on WhatsApp after placing the order.</p>` : ""}
      </div>

      ${showAddons ? `
      <fieldset>
        <legend class="label">Add-ons</legend>
        <div class="flex flex-wrap gap-2">${ADDONS.map((a) => `<button type="button" class="opt !min-h-11 !py-2 !px-3.5 text-[14px] font-semibold" aria-pressed="false" data-addon="${a.id}">${esc(a.name)} <span class="text-ink-soft font-medium">+${inr(a.price)}</span></button>`).join("")}</div>
      </fieldset>` : ""}
    </div>
  </div>
  <div class="shrink-0 border-t border-line px-5 md:px-8 pt-3 pb-safe bg-white md:rounded-b-[28px] flex items-center gap-3">
    <div class="inline-flex items-center rounded-full ring-1 ring-line h-14 shrink-0">
      <button type="button" class="w-11 h-11 grid place-items-center rounded-full hover:bg-berry-50" data-step="-1" aria-label="Decrease quantity">${icon("minus", "w-4 h-4")}</button>
      <span class="w-6 text-center font-bold text-lg" data-draft-qty aria-live="polite">1</span>
      <button type="button" class="w-11 h-11 grid place-items-center rounded-full hover:bg-berry-50" data-step="1" aria-label="Increase quantity">${icon("plus", "w-4 h-4")}</button>
    </div>
    <button type="button" class="btn btn-primary btn-lg flex-1 justify-between" data-add-to-cart><span>Add to cart</span><span data-draft-total>₹0</span></button>
  </div>`;
}

function bindSheet(p: Product) {
  $$("[data-size]", sheet).forEach((b) =>
    b.addEventListener("click", () => {
      draft!.size = b.dataset.size!;
      updateSheet(p);
    })
  );
  $("[data-eggless]", sheet)?.addEventListener("click", () => {
    draft!.eggless = !draft!.eggless;
    updateSheet(p);
  });
  $$("[data-addon]", sheet).forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.dataset.addon!;
      draft!.addons.has(id) ? draft!.addons.delete(id) : draft!.addons.add(id);
      updateSheet(p);
    })
  );
  $$("[data-step]", sheet).forEach((b) =>
    b.addEventListener("click", () => {
      draft!.qty = Math.max(1, Math.min(20, draft!.qty + Number(b.dataset.step)));
      updateSheet(p);
    })
  );
  const msg = $<HTMLInputElement>("#psMsg", sheet);
  msg?.addEventListener("input", () => ($("[data-msg-count]", sheet)!.textContent = String(msg.value.length)));
  const notes = $<HTMLTextAreaElement>("#psNotes", sheet)!;
  notes.addEventListener("input", () => notes.removeAttribute("aria-invalid"));
  $("[data-add-to-cart]", sheet)!.addEventListener("click", () => {
    if (p.custom && notes.value.trim().length < 3) {
      notes.setAttribute("aria-invalid", "true");
      notes.focus();
      toast("Tell us a little about the design");
      return;
    }
    cart.addLine({ id: p.id, size: draft!.size, eggless: draft!.eggless, addons: [...draft!.addons], qty: draft!.qty, message: msg?.value.trim() ?? "", notes: notes.value.trim() });
    toast(`${p.name} added to cart`);
    closeLayer(true);
    openLayerEl(drawer);
  });
}

function updateSheet(p: Product) {
  if (!draft) return;
  $$("[data-size]", sheet).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.size === draft!.size)));
  $$("[data-addon]", sheet).forEach((b) => b.setAttribute("aria-pressed", String(draft!.addons.has(b.dataset.addon!))));
  const sw = $("[data-eggless]", sheet);
  if (sw) {
    sw.setAttribute("aria-checked", String(draft.eggless));
    $("[data-egg-note]", sheet)!.textContent = `+${inr(cart.egglessExtra(p, draft.size))} for this size`;
  }
  $("[data-draft-qty]", sheet)!.textContent = String(draft.qty);
  const unit = cart.unitPrice({ id: p.id, size: draft.size, eggless: draft.eggless, addons: [...draft.addons], message: "", notes: "" });
  $("[data-draft-total]", sheet)!.textContent = inr(unit * draft.qty);
}

// Deep link: any page with ?order=<id> or #order-<id> opens the customiser
const deep = new URLSearchParams(location.search).get("order") ?? (location.hash.startsWith("#order-") ? location.hash.slice(7) : null);
if (deep && productById(deep)) window.setTimeout(() => openProduct(deep), 200);

/* ── Reveal on scroll ── */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io?.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" })
  : null;
$$(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));



export { openProduct, currentLayer };
