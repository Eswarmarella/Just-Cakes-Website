/**
 * Shared HTML partials. Rendered into every page at build time by the
 * `partials` Vite plugin (see vite.config.ts), so pages ship as real static HTML.
 */
import { SITE, ORDER, DELIVERY_AREAS, PRIMARY_PHONE } from "../config";
import { CATEGORIES, PRODUCTS, startingPrice, type Product, type Category } from "../data/catalog";
import { REVIEWS, REVIEW_TOPICS, FAQS } from "../data/content";
import { icon, whatsappIcon, starFill, googleG } from "./icons";
import { illustrate, type Art } from "./illustrations";
import { photoImg, type Photo } from "../data/images";

export const esc = (s: string | number) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const waHref = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const fullAddress = `${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.locality}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`;

/** Illustration underneath, real photo on top (fades in when loaded, removed if it fails) */
export function media(p: { art: Art; photo?: Photo }, sizes = "(min-width: 1024px) 25vw, (min-width: 520px) 50vw, 40vw", key = "m"): string {
  return illustrate(p.art, key) + (p.photo ? photoImg(p.photo, sizes, { cls: "absolute inset-0 w-full h-full object-cover" }) : "");
}

const NAV = [
  { id: "menu", label: "Signature Menu", href: "menu.html" },
  { id: "custom", label: "Custom Theme Cakes", href: "custom-cakes.html" },
  { id: "pinata", label: "Piñata & Hammer Cakes", href: "menu.html#pinata" },
  { id: "pastries", label: "Pastries & Desserts", href: "menu.html#pastries" },
  { id: "party", label: "Party Orders", href: "custom-cakes.html#party-orders" },
];
const MENU_LINKS = CATEGORIES.map((c) => ({ href: `menu.html#${c.id}`, label: c.name, blurb: c.blurb, c }));
const CUSTOM_LINKS = [
  { href: "custom-cakes.html", label: "Custom theme cakes", blurb: "Fondant, buttercream & multi-tier designs" },
  { href: "custom-cakes.html#party-orders", label: "Party & wedding orders", blurb: "Weddings, corporate & bulk orders" },
  { href: "custom-cakes.html#quote", label: "Request a design quote", blurb: "Share an idea or reference photo" },
];
const MORE = [
  { id: "about", label: "About us", href: "about.html" },
  { id: "contact", label: "Contact & directions", href: "contact.html" },
];
const WA_CUSTOM = "Hi Just Cakes! I'd like to order a custom cake. Here's my idea:";

export function logo(dark = false): string {
  return `<a href="index.html" class="flex items-center gap-2 md:gap-2.5 shrink-0 min-w-0" aria-label="${SITE.name} — home">
    <svg class="w-9 h-9 md:w-10 md:h-10" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#D23C63"/>
      <path d="M10 22h20v8a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff"/>
      <path d="M10 22h20v3c-2.5 0-2.5 1.6-5 1.6S22.5 25 20 25s-2.5 1.6-5 1.6S12.5 25 10 25z" fill="#3E2723"/>
      <path d="M12 17h16a2 2 0 0 1 2 2v3H10v-3a2 2 0 0 1 2-2z" fill="#FFE1EA"/>
      <rect x="19" y="9.5" width="2" height="7" rx="1" fill="#fff"/>
      <path d="M20 5.5c1.6 1.5 1.6 2.9 0 3.9-1.6-1-1.6-2.4 0-3.9z" fill="#FFC94A"/>
    </svg>
    <span class="leading-none"><span class="block font-display font-bold text-[18px] min-[360px]:text-[20px] md:text-[23px] tracking-tight ${dark ? "text-white" : "text-ink"}">${SITE.name}</span><span class="block text-[9.5px] md:text-[10.5px] font-semibold tracking-[.12em] md:tracking-[.14em] uppercase mt-0.5 ${dark ? "text-gold" : "text-gold-600"}">Celebration Bakery</span></span>
  </a>`;
}

export function header(active = ""): string {
  const navLink = (id: string, label: string, href: string) =>
    `<a href="${href}" class="nav-link ${id === active ? "is-active" : ""}" ${id === active ? 'aria-current="page"' : ""}>${label}</a>`;
  const dropdown = (id: string, label: string, body: string, wide = false) => `
    <div class="relative" data-dropdown>
      <button type="button" class="nav-link inline-flex items-center gap-1 ${id === active ? "is-active" : ""}" aria-expanded="false" aria-haspopup="true" data-dd-toggle>${label}${icon("chevronDown", "w-4 h-4 transition-transform duration-200 [[aria-expanded=true]>&]:rotate-180")}</button>
      <div class="dd-panel ${wide ? "w-[640px]" : "w-[340px]"}" data-dd-panel hidden>${body}</div>
    </div>`;
  const menuPanel = `<div class="grid grid-cols-2 gap-1 p-2">${MENU_LINKS.map((m) => `
      <a href="${m.href}" class="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-paper transition">
        <span class="relative w-14 h-14 shrink-0 rounded-xl overflow-hidden grid place-items-center" style="background:${m.c.tint}">${media(m.c, "56px", "nv")}</span>
        <span class="min-w-0"><span class="block font-semibold text-[14.5px] text-ink">${esc(m.label)}</span><span class="block text-[12.5px] text-ink-soft leading-snug">${esc(m.blurb)}</span></span>
      </a>`).join("")}</div>
    <a href="menu.html" class="flex items-center justify-between border-t border-line px-5 py-3.5 text-[14.5px] font-semibold text-berry-600 hover:bg-paper rounded-b-3xl">View the full signature menu ${icon("arrowRight", "w-4 h-4")}</a>`;
  const customPanel = `<div class="p-2">${CUSTOM_LINKS.map((m) => `
      <a href="${m.href}" class="block rounded-2xl px-4 py-3 hover:bg-paper transition"><span class="block font-semibold text-[14.5px] text-ink">${esc(m.label)}</span><span class="block text-[12.5px] text-ink-soft">${esc(m.blurb)}</span></a>`).join("")}</div>`;
  const links = [
    navLink("home", "Home", "index.html"),
    dropdown("menu", "Menu", menuPanel, true),
    dropdown("custom", "Custom Cakes", customPanel),
    navLink("party", "Party Orders", "custom-cakes.html#party-orders"),
    navLink("about", "About Us", "about.html"),
    navLink("contact", "Contact", "contact.html"),
  ].join("");
  const phones = SITE.phones.map((p) => `<a href="tel:${p.tel}" class="font-semibold text-white hover:text-gold whitespace-nowrap">${p.display}</a>`).join(' <span class="text-white/40">/</span> ');
  return `
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] btn btn-dark">Skip to content</a>
<div class="bg-cocoa text-white/85 text-[12px] md:text-[13px]">
  <div class="wrap flex items-center justify-center md:justify-between gap-x-6 gap-y-1 py-1.5 md:py-2 flex-wrap text-center">
    <span class="hidden md:inline-flex items-center gap-1.5">${icon("truck", "w-4 h-4 text-gold")}Fast Delivery Across Kovilambakkam & South Chennai</span>
    <span class="hidden sm:inline-flex items-center gap-1.5">${icon("leaf", "w-4 h-4 text-gold")}Pure Veg / Eggless Cakes Available</span>
    <span class="inline-flex items-center gap-x-4 gap-y-1 flex-wrap justify-center">
      <span class="inline-flex items-center gap-1.5">${icon("phone", "w-4 h-4 text-gold")}Order Now: ${phones}</span>
      <a href="${waHref("Hi Just Cakes! I'd like to place an order.")}" target="_blank" rel="noopener" class="hidden lg:inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold">${whatsappIcon("w-4 h-4 text-gold")}WhatsApp ${SITE.whatsappDisplay}</a>
    </span>
  </div>
</div>
<header class="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-line transition-shadow" data-header>
  <div class="wrap h-[60px] md:h-[78px] flex items-center gap-2 md:gap-3">
    <button type="button" class="xl:hidden -ml-2 grid place-items-center w-11 h-11 rounded-full hover:bg-berry-50 shrink-0" aria-label="Open menu" aria-controls="mobileNav" aria-expanded="false" data-open-nav>${icon("menu", "w-6 h-6")}</button>
    ${logo()}
    <nav class="hidden xl:flex items-center gap-0.5 ml-3 2xl:gap-1 2xl:ml-10" aria-label="Main">${links}</nav>
    <div class="ml-auto flex items-center gap-2">
      <a href="menu.html" class="btn btn-primary min-h-10 md:min-h-11 px-3.5 min-[360px]:px-4 md:px-5 text-[14px] md:text-[15px] shadow-none md:shadow-[0_10px_24px_-10px_rgb(210_60_99/.7)]">Order<span class="max-[359px]:hidden"> Online</span></a>
      <a href="${waHref(WA_CUSTOM)}" target="_blank" rel="noopener" class="hidden md:inline-flex btn btn-gold min-h-11 px-4 text-[15px]">${whatsappIcon("w-5 h-5")}<span class="hidden lg:inline xl:hidden min-[1440px]:inline">WhatsApp Custom Order</span><span class="hidden xl:inline min-[1440px]:hidden">WhatsApp Order</span><span class="lg:hidden">WhatsApp</span></a>
      <button type="button" class="relative hidden md:grid place-items-center w-11 h-11 rounded-full bg-berry-50 text-ink hover:bg-berry-100 transition" aria-label="Open cart" data-open-cart>
        ${icon("bag", "w-[22px] h-[22px]")}
        <span class="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-berry text-white text-[11px] font-bold grid place-items-center ring-2 ring-white" data-cart-count hidden>0</span>
      </button>
    </div>
  </div>
</header>

<div class="overlay" data-overlay hidden></div>
<aside id="mobileNav" class="drawer drawer-left" aria-label="Menu" hidden>
  <div class="flex items-center justify-between px-5 h-16 border-b border-line shrink-0">${logo()}<button type="button" class="grid place-items-center w-11 h-11 rounded-full hover:bg-berry-50" aria-label="Close menu" data-close>${icon("x", "w-6 h-6")}</button></div>
  <nav class="scroll-area flex-1 p-3" aria-label="Mobile">
    <a href="index.html" class="flex items-center justify-between rounded-2xl px-4 py-3 text-[17px] font-semibold hover:bg-berry-50 ${active === "home" ? "bg-berry-50 text-berry-600" : ""}">Home ${icon("chevronRight", "w-5 h-5 text-ink-soft")}</a>
    ${[...NAV, ...MORE].map((n) => `<a href="${n.href}" class="flex items-center justify-between rounded-2xl px-4 py-3 text-[17px] font-semibold hover:bg-berry-50 ${n.id === active ? "bg-berry-50 text-berry-600" : ""}">${n.label} ${icon("chevronRight", "w-5 h-5 text-ink-soft")}</a>`).join("")}
    <div class="mx-1 mt-4 rounded-2xl bg-paper ring-1 ring-line p-4 text-[14px] space-y-1.5">
      <p class="flex items-center gap-2">${icon("truck", "w-4 h-4 text-gold-600")}2-hour express delivery</p>
      <p class="flex items-center gap-2">${icon("leaf", "w-4 h-4 text-gold-600")}Pure veg / eggless available</p>
      <p class="flex items-center gap-2">${icon("clock", "w-4 h-4 text-gold-600")}${esc(SITE.hours.label)}</p>
    </div>
  </nav>
  <div class="p-4 border-t border-line grid grid-cols-2 gap-2 shrink-0">
    <a href="menu.html" class="btn btn-primary">Order Online</a>
    <a href="${waHref(WA_CUSTOM)}" target="_blank" rel="noopener" class="btn btn-gold">${whatsappIcon("w-5 h-5")}Custom order</a>
  </div>
</aside>`;
}

export function footer(): string {
  const a = SITE.address;
  return `
<footer class="bg-cocoa text-white/80 pt-14 md:pt-16 pb-10 md:pb-14">
  <div class="wrap grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.4fr]">
    <div>
      ${logo(true)}
      <p class="mt-4 max-w-sm text-[15px] leading-relaxed">Artisanal celebration bakery and custom cake studio in S. Kolathur, Kovilambakkam — freshly baked to order, with eggless options and 2-hour express delivery.</p>
      <a href="${SITE.reviewUrl}" target="_blank" rel="noopener" class="mt-5 inline-flex items-center gap-3 rounded-2xl bg-white/5 ring-1 ring-white/10 px-4 py-3 hover:bg-white/10 transition">
        ${googleG("w-6 h-6")}<span><span class="flex items-center gap-1 text-white font-bold">${SITE.rating.value} <span class="text-gold flex">${starFill("w-4 h-4").repeat(5)}</span></span><span class="text-[13px]">Rated on Google · ${SITE.rating.count}+ reviews</span></span>
      </a>
    </div>
    <div>
      <h2 class="text-white font-display text-lg font-bold">Cakes</h2>
      <ul class="mt-4 space-y-2.5 text-[15px]">
        <li><a class="hover:text-white" href="menu.html">Signature menu</a></li>
        ${CATEGORIES.map((c) => `<li><a class="hover:text-white" href="menu.html#${c.id}">${esc(c.short)}</a></li>`).join("")}
      </ul>
    </div>
    <div>
      <h2 class="text-white font-display text-lg font-bold">Bakery</h2>
      <ul class="mt-4 space-y-2.5 text-[15px]">
        <li><a class="hover:text-white" href="custom-cakes.html">Custom theme cakes</a></li>
        <li><a class="hover:text-white" href="custom-cakes.html#party-orders">Party orders</a></li>
        <li><a class="hover:text-white" href="about.html">About us</a></li>
        <li><a class="hover:text-white" href="contact.html">Contact</a></li>
        <li><a class="hover:text-white" href="contact.html#delivery">Delivery areas</a></li>
        ${SITE.instagram ? `<li><a class="hover:text-white inline-flex items-center gap-2" href="${SITE.instagram}" target="_blank" rel="noopener">${icon("instagram", "w-4 h-4")}Instagram</a></li>` : ""}
      </ul>
    </div>
    <div>
      <h2 class="text-white font-display text-lg font-bold">Visit & order</h2>
      <address class="not-italic mt-4 text-[15px] leading-relaxed"><strong class="text-white">${SITE.name}</strong>, ${esc(a.line1)}, ${esc(a.line2)}, ${esc(a.locality)} (${esc(a.landmark)}), ${esc(a.city)}, ${esc(a.region)} - ${esc(a.postalCode)}, India</address>
      <ul class="mt-4 space-y-2 text-[15px]">
        <li class="flex flex-wrap items-center gap-x-2 gap-y-1">${icon("phone", "w-4 h-4 text-gold")}Call: ${SITE.phones.map((p) => `<a class="text-white font-semibold hover:underline whitespace-nowrap" href="tel:${p.tel}">${p.display}</a>`).join(" | ")}</li>
        <li class="flex items-center gap-2">${whatsappIcon("w-4 h-4 text-gold")}WhatsApp orders: <a class="text-white font-semibold hover:underline whitespace-nowrap" href="${waHref("Hi Just Cakes!")}" target="_blank" rel="noopener">${SITE.whatsappDisplay}</a></li>
        <li class="flex items-center gap-2">${icon("star", "w-4 h-4 text-gold")}Rated ${SITE.rating.value}★ on Google (${SITE.rating.count}+ reviews)</li>
        <li class="flex items-center gap-2">${icon("clock", "w-4 h-4 text-gold")}${esc(SITE.hours.label)}</li>
      </ul>
    </div>
  </div>
  <div class="wrap mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between text-[13px] text-white/60">
    <p>© <span data-year>2026</span> ${SITE.name}, Chennai. All rights reserved.</p>
    ${SITE.fssai ? `<p>FSSAI Lic. No. ${esc(SITE.fssai)}</p>` : `<p>Pay by UPI · Orders confirmed on WhatsApp</p>`}
  </div>
</footer>`;
}

/** Elements that float above every page: WhatsApp button, mobile cart bar, cart drawer, product sheet, toast */
export function overlays(page = ""): string {
  const waText = page === "custom" ? "Hi Just Cakes! I'd like a custom cake. Can you help?" : "Hi Just Cakes! I have a question about ordering a cake.";
  return `
<a href="${waHref(waText)}" target="_blank" rel="noopener" class="fab-wa group fixed z-[60] right-6 bottom-6 isolate hidden md:flex items-center gap-2 rounded-full bg-wa text-white shadow-lift h-14 pl-4 pr-4 md:pr-5 hover:bg-wa-600 transition" data-fab aria-label="Chat with us on WhatsApp">
  ${whatsappIcon("w-7 h-7")}
  <span class="hidden md:inline font-semibold">Chat with us</span>
</a>

<nav class="md:hidden fixed inset-x-0 bottom-0 z-[55] bg-white/97 backdrop-blur border-t border-line shadow-[0_-8px_24px_-12px_rgb(62_39_35/.25)] px-3 pt-2 pb-safe" aria-label="Quick actions" data-bottom-bar>
  <div class="grid grid-cols-[1fr_1fr_1.7fr] gap-2">
    <a href="tel:${PRIMARY_PHONE.tel}" class="flex flex-col items-center justify-center gap-0.5 min-h-[52px] rounded-2xl bg-paper text-ink text-[12.5px] font-semibold">${icon("phone", "w-5 h-5")}Call</a>
    <a href="${waHref("Hi Just Cakes! I'd like to place an order.")}" target="_blank" rel="noopener" class="flex flex-col items-center justify-center gap-0.5 min-h-[52px] rounded-2xl bg-[#E9F7EE] text-wa-600 text-[12.5px] font-semibold">${whatsappIcon("w-5 h-5")}WhatsApp</a>
    <a href="menu.html" class="btn btn-primary min-h-[52px] rounded-2xl text-[15px] px-3" data-bar-order>${icon("cake", "w-5 h-5")}Order Online</a>
    <button type="button" class="btn btn-primary min-h-[52px] rounded-2xl text-[15px] px-3 justify-between" data-open-cart data-bar-cart hidden>
      <span class="flex items-center gap-1.5">${icon("bag", "w-5 h-5")}<span data-cart-bar-count>Cart</span></span>
      <span class="font-bold" data-cart-bar-total>₹0</span>
    </button>
  </div>
</nav>

<aside class="drawer drawer-right shadow-lift" id="cartDrawer" aria-label="Your cart" hidden>
  <div class="flex items-center justify-between px-5 h-16 border-b border-line shrink-0">
    <h2 class="text-xl font-bold">Your cart</h2>
    <button type="button" class="grid place-items-center w-11 h-11 rounded-full hover:bg-berry-50" aria-label="Close cart" data-close>${icon("x", "w-6 h-6")}</button>
  </div>
  <div class="scroll-area flex-1 px-5 py-4" data-cart-lines></div>
  <div class="border-t border-line px-5 pt-4 pb-safe shrink-0 bg-white" data-cart-footer>
    <div class="flex items-center justify-between text-[15px]"><span class="text-ink-soft">Subtotal</span><span class="font-bold text-lg" data-cart-subtotal>₹0</span></div>
    <p class="hint mb-3" data-free-delivery-note></p>
    <a href="checkout.html" class="btn btn-primary btn-block btn-lg">Checkout ${icon("arrowRight", "w-5 h-5")}</a>
  </div>
</aside>

<div class="drawer sheet shadow-lift" id="productSheet" role="dialog" aria-modal="true" aria-labelledby="psTitle" hidden></div>

<div class="toast" role="status" aria-live="polite"><div class="rounded-full bg-ink text-white px-5 py-3 text-[15px] font-semibold shadow-lift flex items-center gap-2" data-toast-text></div></div>`;
}

/* ───────── Cards ───────── */

export function productCard(p: Product, opts: { compact?: boolean } = {}): string {
  const from = startingPrice(p);
  const per = p.sizes[0] ? (p.unit === "box" ? p.sizes[0].label.toLowerCase() : p.sizes[0].label) : "";
  const wa = waHref(`Hi Just Cakes! I'd like to order the ${p.name}.`);
  const primary = p.quote
    ? `<a href="custom-cakes.html?design=${p.id}#quote" class="btn btn-dark min-h-11 px-3 text-[14.5px] flex-1">Get a quote</a>`
    : `<button type="button" class="btn btn-dark min-h-11 px-3 text-[14.5px] flex-1 group-hover:bg-berry" data-customize="${p.id}">${icon("bag", "w-4 h-4 max-[380px]:hidden")}Quick buy</button>`;
  return `
<article class="group card overflow-hidden flex max-[519px]:flex-row flex-col hover:shadow-lift hover:-translate-y-0.5 transition duration-300 ${opts.compact ? "w-[78vw] max-w-[300px] sm:w-[300px]" : ""}" data-product="${p.id}" data-category="${p.category}" data-best="${p.bestseller ? 1 : 0}" data-eggless="${p.eggless ? 1 : 0}" data-express="${p.express ? 1 : 0}" data-search="${esc((p.name + " " + p.short + " " + p.category).toLowerCase())}">
  ${p.quote ? `<a href="custom-cakes.html?design=${p.id}#quote" class="illus-tile aspect-[5/4] w-full max-[519px]:w-[40%] max-[519px]:shrink-0 max-[519px]:aspect-auto max-[519px]:min-h-[176px]" style="background:${p.tint}" aria-label="Get a quote for ${esc(p.name)}">` : `<button type="button" class="illus-tile aspect-[5/4] w-full max-[519px]:w-[40%] max-[519px]:shrink-0 max-[519px]:aspect-auto max-[519px]:min-h-[176px]" style="background:${p.tint}" data-customize="${p.id}" aria-label="Customise ${esc(p.name)}">`}
    ${media(p)}
    <span class="absolute top-3 left-3 max-[519px]:top-2 max-[519px]:left-2 flex flex-wrap gap-1.5">
      ${p.badge ? `<span class="pill bg-white text-ink shadow-sm max-[519px]:!text-[11px] max-[519px]:!px-2">${esc(p.badge)}</span>` : p.bestseller ? `<span class="pill bg-white text-ink shadow-sm max-[519px]:!text-[11px] max-[519px]:!px-2">Bestseller</span>` : ""}
      ${p.express ? `<span class="pill bg-ink text-white shadow-sm max-[519px]:hidden">${icon("truck", "w-3.5 h-3.5 text-gold")}2-hr express</span>` : ""}
    </span>
    ${p.eggless ? `<span class="absolute bottom-3 right-3 max-[519px]:hidden pill bg-white/95 text-wa-600 shadow-sm" title="Eggless available">${icon("leaf", "w-3.5 h-3.5")}Eggless</span>` : ""}
  ${p.quote ? "</a>" : "</button>"}
  <div class="p-4 sm:p-5 flex flex-col flex-1 min-w-0">
    <h3 class="text-[17px] sm:text-[18px] font-bold leading-snug">${esc(p.name)}</h3>
    <p class="mt-1 text-[14px] sm:text-[14.5px] text-ink-soft leading-snug flex-1 max-[519px]:line-clamp-2">${esc(p.short)}</p>
    ${p.express || p.eggless ? `<p class="min-[520px]:hidden mt-1.5 flex flex-wrap gap-x-2.5 text-[12px] font-semibold">${p.express ? `<span class="inline-flex items-center gap-1 text-berry-600">${icon("truck", "w-3.5 h-3.5")}2-hr express</span>` : ""}${p.eggless ? `<span class="inline-flex items-center gap-1 text-wa-600">${icon("leaf", "w-3.5 h-3.5")}Eggless</span>` : ""}</p>` : ""}
    <p class="mt-3 leading-tight">${from === null ? `<span class="text-[18px] font-bold">Custom quote</span><span class="text-[13px] text-ink-soft block">Priced to your design</span>` : `<span class="text-[19px] font-bold">${inr(from)}</span> <span class="text-[13px] text-ink-soft">${p.fromPrice ? "onwards" : ""} · ${esc(per)}</span>`}</p>
    <div class="mt-3 sm:mt-4 flex gap-2">
      ${primary}
      <a href="${wa}" target="_blank" rel="noopener" class="btn btn-gold min-h-11 px-3.5 text-[14.5px]" aria-label="Order ${esc(p.name)} on WhatsApp">${whatsappIcon("w-5 h-5")}<span class="${opts.compact ? "sr-only" : "hidden min-[640px]:inline"}">WhatsApp</span></a>
    </div>
  </div>
</article>`;
}

export function categoryCard(c: Category): string {
  const n = PRODUCTS.filter((p) => p.category === c.id).length;
  return `
<a href="menu.html#${c.id}" class="group relative flex flex-col overflow-hidden rounded-3xl ring-1 ring-black/5 hover:shadow-lift hover:-translate-y-0.5 transition duration-300" style="background:${c.tint}">
  <div class="illus-tile aspect-[6/5] lg:aspect-[16/11]">${media(c, "(min-width: 1024px) 33vw, 50vw", "cat")}</div>
  <div class="px-4 pb-4 sm:px-5 sm:pb-5 -mt-2 flex items-end justify-between gap-2">
    <div><h3 class="text-[16px] sm:text-xl font-bold leading-tight">${esc(c.name)}</h3><p class="text-[13px] sm:text-[14px] text-ink/70 mt-0.5">${n} items · ${esc(c.blurb)}</p></div>
    <span class="hidden sm:grid shrink-0 w-10 h-10 rounded-full bg-white place-items-center group-hover:bg-ink group-hover:text-white transition">${icon("arrowRight", "w-5 h-5")}</span>
  </div>
</a>`;
}

const initials = (n: string) => n.split(" ").map((s) => s[0]).slice(0, 2).join("");
export function reviewCards(): string {
  const tones = ["bg-berry", "bg-gold-600", "bg-cocoa-2"];
  return REVIEWS.map(
    (r, i) => `
<figure class="card p-6 flex flex-col text-ink">
  <blockquote class="text-[17px] leading-relaxed text-ink flex-1">“${esc(r.text)}”</blockquote>
  <figcaption class="mt-6 flex items-center gap-3">
    <span class="w-11 h-11 rounded-full ${tones[i % 3]} text-white font-bold grid place-items-center" aria-hidden="true">${initials(r.name)}</span>
    <span class="min-w-0 flex-1"><span class="block font-bold">${esc(r.name)}</span><span class="block text-[13px] text-ink-soft">${r.localGuide ? "Local Guide · " : ""}${esc(r.about)}</span></span>
    ${googleG("w-6 h-6 shrink-0")}
  </figcaption>
</figure>`
  ).join("");
}

export function ratingSummary(): string {
  const pct = (SITE.rating.value / 5) * 100;
  return `
<div class="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6 md:p-7">
  <div class="flex items-center gap-4">
    <span class="font-display text-6xl font-extrabold text-white leading-none">${SITE.rating.value}</span>
    <div>
      <div class="relative inline-flex text-white/20" aria-label="${SITE.rating.value} out of 5 stars">${starFill("w-5 h-5").repeat(5)}<span class="absolute inset-0 overflow-hidden flex text-gold" style="width:${pct}%">${starFill("w-5 h-5 shrink-0").repeat(5)}</span></div>
      <p class="text-white/70 text-[15px] mt-1">Based on ${SITE.rating.count} Google reviews</p>
    </div>
  </div>
  <p class="text-[13px] text-white/60 font-semibold mt-6 mb-2">What people mention</p>
  <div class="flex flex-wrap gap-2">${REVIEW_TOPICS.map((t) => `<span class="pill bg-white/10 text-white">${esc(t.label)} <span class="text-gold">${t.count}</span></span>`).join("")}</div>
  <a href="${SITE.reviewUrl}" target="_blank" rel="noopener" class="btn btn-light btn-block mt-6">${googleG("w-5 h-5")}Review us on Google</a>
</div>`;
}

export function faqList(items = FAQS): string {
  return `<div class="divide-y divide-line card px-5 sm:px-7">${items
    .map(
      (f, i) => `
  <details class="group py-1" ${i === 0 ? "open" : ""}>
    <summary class="flex items-center justify-between gap-4 py-4 cursor-pointer list-none text-[17px] font-semibold [&::-webkit-details-marker]:hidden">${esc(f.q)}<span class="shrink-0 grid place-items-center w-9 h-9 rounded-full bg-berry-50 transition group-open:rotate-180">${icon("chevronDown", "w-5 h-5")}</span></summary>
    <p class="pb-5 -mt-1 text-ink-soft leading-relaxed">${esc(f.a)}</p>
  </details>`
    )
    .join("")}</div>`;
}

export function deliveryTable(): string {
  return `<ul class="grid sm:grid-cols-2 gap-2">${DELIVERY_AREAS.map(
    (d) => `<li class="flex items-center justify-between rounded-2xl bg-white ring-1 ring-line px-4 py-3"><span class="flex items-center gap-2 font-medium">${icon("pin", "w-4 h-4 text-berry")}${esc(d.name)}</span><span class="font-semibold">${inr(d.fee)}</span></li>`
  ).join("")}</ul>
  <p class="hint mt-3">Free delivery on orders above ${inr(ORDER.freeDeliveryAbove)}. Not on the list? Message us — we often can.</p>`;
}

export function contactActions(): string {
  return `<div class="grid sm:grid-cols-3 gap-2">
    <a href="tel:${PRIMARY_PHONE.tel}" class="btn btn-dark">${icon("phone", "w-4 h-4")}Call now</a>
    <a href="${waHref("Hi Just Cakes! I have a question.")}" target="_blank" rel="noopener" class="btn btn-gold">${whatsappIcon("w-5 h-5")}WhatsApp</a>
    <a href="${SITE.mapsUrl}" target="_blank" rel="noopener" class="btn btn-outline">${icon("pin", "w-4 h-4")}Directions</a>
  </div>`;
}

export function jsonLd(): string {
  const a = SITE.address;
  const data = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phones.map((p) => p.tel),
    priceRange: "₹₹",
    servesCuisine: "Cakes, Brownies, Desserts",
    address: { "@type": "PostalAddress", streetAddress: `${a.line1}, ${a.line2}`, addressLocality: `${a.locality}, ${a.city}`, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsUrl,
    hasMenu: `${SITE.url}/menu.html`,
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: SITE.hours.open, closes: SITE.hours.close }],
    areaServed: DELIVERY_AREAS.map((d) => d.name),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function faqJsonLd(): string {
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  })}</script>`;
}

export const tokens: Record<string, string> = {
  phone: PRIMARY_PHONE.tel,
  phoneDisplay: PRIMARY_PHONE.display,
  phone2: SITE.phones[1].tel,
  phone2Display: SITE.phones[1].display,
  landmark: SITE.address.landmark,
  whatsappDisplay: SITE.whatsappDisplay,
  celebrations: SITE.celebrations,
  address: fullAddress,
  hours: SITE.hours.label,
  mapsUrl: SITE.mapsUrl,
  mapsEmbed: SITE.mapsEmbed,
  reviewUrl: SITE.reviewUrl,
  rating: String(SITE.rating.value),
  ratingCount: String(SITE.rating.count),
  siteUrl: SITE.url,
  freeDelivery: inr(ORDER.freeDeliveryAbove),
};

/** Two-way order & custom quote form (home + custom cakes page). Behaviour: src/scripts/order-form.ts */
export function orderForm(mode: "ready" | "custom" = "ready"): string {
  const opt = (v: string, label = v) => `<option value="${esc(v)}">${esc(label)}</option>`;
  const ready = PRODUCTS.filter((p) => !p.quote && p.unit !== "box" && p.unit !== "piece");
  const occasions = ["Birthday", "Anniversary", "Wedding", "Baby Shower", "Corporate"];
  const weights = ["0.5 Kg", "1 Kg", "2 Kg", "Multi-Tier"];
  return `
<form class="card p-5 sm:p-8" novalidate data-order-form data-default-mode="${mode}" aria-labelledby="of-h">
  <div class="grid grid-cols-2 p-1 rounded-full bg-paper ring-1 ring-line" role="tablist" aria-label="Type of order">
    <button type="button" role="tab" class="min-h-12 rounded-full font-semibold text-[14.5px] sm:text-[15px] px-2 transition aria-selected:bg-ink aria-selected:text-white aria-selected:shadow-card" data-of-mode="ready" aria-selected="${mode === "ready"}">Order Ready-Made Cake</button>
    <button type="button" role="tab" class="min-h-12 rounded-full font-semibold text-[14.5px] sm:text-[15px] px-2 transition aria-selected:bg-ink aria-selected:text-white aria-selected:shadow-card" data-of-mode="custom" aria-selected="${mode === "custom"}">Request Custom Cake Design</button>
  </div>
  <h3 id="of-h" class="mt-6 text-2xl font-display font-bold" data-of-title>${mode === "ready" ? "Order a ready-made cake" : "Request a custom cake design"}</h3>
  <p class="text-ink-soft mt-1 text-[15px]" data-of-sub>${mode === "ready" ? "Freshly baked, with 2-hour express delivery for same-day orders." : "Share your idea and a reference photo — we'll reply with a design and quote."}</p>

  <div class="mt-6 grid sm:grid-cols-2 gap-4">
    <div data-field><label for="ofName" class="label">Name *</label><input id="ofName" name="name" class="field" autocomplete="name" placeholder="Your full name"></div>
    <div data-field><label for="ofPhone" class="label">Phone / WhatsApp number *</label><input id="ofPhone" name="phone" class="field" type="tel" inputmode="tel" autocomplete="tel" placeholder="98765 43210" maxlength="16"></div>
    <div data-field><label for="ofDate" class="label">Delivery date *</label><input id="ofDate" name="date" class="field" type="date"></div>
    <div><label for="ofOccasion" class="label">Occasion</label><select id="ofOccasion" name="occasion" class="field">${occasions.map((o) => opt(o)).join("")}</select></div>
    <div class="sm:col-span-2">
      <label for="ofType" class="label">Cake type / flavour</label>
      <select id="ofType" name="cake" class="field" data-of-ready>${ready.map((p) => opt(p.name, `${p.name}${startingPrice(p) ? ` — from ${inr(startingPrice(p)!)}` : ""}`)).join("")}</select>
      <select id="ofType2" name="cake" class="field" data-of-custom hidden aria-label="Cake type / flavour">
        ${PRODUCTS.filter((p) => p.quote || p.category === "kids" || p.category === "pinata").map((p) => opt(p.name)).join("")}
        ${["Chocolate truffle flavour", "Choco vanilla flavour", "Fresh fruit & cream flavour", "Pineapple flavour", "Butterscotch flavour", "Not sure — please suggest"].map((f) => opt(f)).join("")}
      </select>
    </div>
    <fieldset class="sm:col-span-2">
      <legend class="label">Weight / tiers</legend>
      <div class="grid grid-cols-2 min-[420px]:grid-cols-4 gap-2" role="radiogroup" data-of-weight>
        ${weights.map((w, i) => `<button type="button" role="radio" class="opt text-center font-semibold !px-1 text-[14.5px]" aria-checked="${i === 1}" data-value="${w}">${w}</button>`).join("")}
      </div>
    </fieldset>
    <div class="sm:col-span-2">
      <span class="label" id="ofEggL">Egg preference</span>
      <div class="grid grid-cols-2 gap-2 max-w-sm" role="radiogroup" aria-labelledby="ofEggL" data-of-egg>
        <button type="button" role="radio" class="opt text-center font-semibold" aria-checked="true" data-value="With egg">With egg</button>
        <button type="button" role="radio" class="opt text-center font-semibold" aria-checked="false" data-value="Eggless">Eggless</button>
      </div>
    </div>
    <div class="sm:col-span-2" data-field>
      <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-1.5">
        <label for="ofAddress" class="label !mb-0">Delivery address *</label>
        <label class="inline-flex items-center gap-2 text-[14px] font-semibold cursor-pointer select-none"><input type="checkbox" class="w-5 h-5 accent-[#D23C63]" data-of-pickup>I'll pick up from the store</label>
      </div>
      <textarea id="ofAddress" name="address" class="field !min-h-12" rows="2" autocomplete="street-address" placeholder="House no., street, area, landmark"></textarea>
    </div>
    <div class="sm:col-span-2">
      <span class="label">Reference image / design notes</span>
      <div class="grid sm:grid-cols-[180px_1fr] gap-3">
        <label class="relative flex flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-line bg-paper hover:border-berry min-h-32 p-3 text-center cursor-pointer transition" data-of-drop>
          <input type="file" accept="image/*" class="sr-only" data-of-file>
          <span data-of-preview class="contents">${icon("plus", "w-6 h-6 text-berry")}<span class="text-[14px] font-semibold">Upload photo</span><span class="text-[12px] text-ink-soft">JPG or PNG, up to 10 MB</span></span>
        </label>
        <textarea id="ofNotes" name="notes" class="field !min-h-32" placeholder="Colours, theme, name on cake, sweetness level, number of tiers…" aria-label="Design notes"></textarea>
      </div>
    </div>
  </div>

  <div class="mt-7 grid gap-3 ${SITE.formEndpoint ? "sm:grid-cols-2" : ""}">
    <button type="submit" class="btn btn-gold btn-lg btn-block" data-of-wa>${whatsappIcon("w-5 h-5")}<span data-of-wa-label>Send on WhatsApp</span></button>
    ${SITE.formEndpoint ? `<button type="button" class="btn btn-outline btn-lg btn-block" data-of-submit>Submit request</button>` : ""}
  </div>
  <p class="hint text-center" data-of-hint>Opens WhatsApp (${esc(SITE.whatsappDisplay)}) with your details filled in.</p>
  <div class="mt-4 rounded-2xl bg-[#E9F7EE] text-[15px] p-4" data-of-done hidden role="status"></div>
</form>`;
}
