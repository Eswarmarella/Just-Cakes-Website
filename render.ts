/**
 * Build-time HTML includes.
 *   <!-- @header home -->   → shared partial (with an argument)
 *   {{phoneDisplay}}        → value from config
 *   {{wa:Message text}}     → WhatsApp link with pre-filled text
 *   {{icon:name:classes}}   → inline SVG icon
 */
import * as P from "./partials";
import { CATEGORIES, PRODUCTS } from "../data/catalog";
import { heroSceneSVG, shopSVG, illustrate } from "./illustrations";
import { PAGE_PHOTOS, photoImg } from "../data/images";
import { icon, whatsappIcon, starFill, googleG } from "./icons";

const blocks: Record<string, (arg: string) => string> = {
  meta: () => `
  <meta name="theme-color" content="#E23D6D">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <link rel="manifest" href="site.webmanifest">
  <meta property="og:site_name" content="Just Cakes">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_IN">
  <meta property="og:image" content="{{siteUrl}}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">`,
  header: (a) => P.header(a),
  footer: () => P.footer(),
  overlays: (a) => P.overlays(a),
  categories: () => CATEGORIES.map(P.categoryCard).join(""),
  bestsellers: () => PRODUCTS.filter((p) => p.bestseller).map((p) => P.productCard(p, { compact: true })).join(""),
  menu: () =>
    CATEGORIES.map(
      (c) => `
<section id="${c.id}" class="scroll-mt-40" data-menu-section="${c.id}" aria-labelledby="h-${c.id}">
  <div class="flex items-end justify-between gap-4 mb-5">
    <div><h2 id="h-${c.id}" class="text-[26px] md:text-[32px] font-bold">${P.esc(c.name)}</h2><p class="text-ink-soft mt-0.5">${P.esc(c.blurb)}</p></div>
  </div>
  <div class="grid gap-4 sm:gap-5 grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3">${PRODUCTS.filter((p) => p.category === c.id).map((p) => P.productCard(p)).join("")}</div>
</section>`
    ).join(""),
  menuChips: () =>
    CATEGORIES.map((c) => `<a href="#${c.id}" class="chipnav" data-chip="${c.id}">${P.esc(c.name)}</a>`).join(""),
  reviews: () => P.reviewCards(),
  orderForm: (a) => P.orderForm(a === "custom" ? "custom" : "ready"),
  catalog: () => PRODUCTS.filter((p) => ["heart-pinata", "butterfly-princess", "fondant-character", "wedding-tier", "chocolate-truffle", "choco-chip-overload", "death-by-chocolate", "mixed-fruit", "pineapple-mango", "cartoon-cake", "first-birthday", "photo-cake"].includes(p.id)).map((p) => P.productCard(p)).join(""),
  catalogTabs: () => [["all", "All"], ...CATEGORIES.filter((c) => c.id !== "pastries").map((c) => [c.id, c.name])].map(([id, n], i) => `<button type="button" role="tab" class="chipnav" data-tab="${id}" aria-selected="${i === 0}" aria-current="${i === 0}">${P.esc(n)}</button>`).join(""),
  rating: () => P.ratingSummary(),
  faq: () => P.faqList(),
  faqld: () => P.faqJsonLd(),
  ld: () => P.jsonLd(),
  delivery: () => P.deliveryTable(),
  contactActions: () => P.contactActions(),
  hero: () => heroSceneSVG(),
  shop: () => shopSVG(),
  /** <!-- @photo hero --> → a page photo as a full-cover <img> */
  photo: (key) => {
    const ph = PAGE_PHOTOS[key as keyof typeof PAGE_PHOTOS];
    return ph ? photoImg(ph, key === "hero" ? "100vw" : "(min-width: 1024px) 50vw, 100vw", { eager: key === "hero", max: 1920, cls: "absolute inset-0 w-full h-full object-cover" }) : "";
  },
  /** product media: photo with illustration fallback */
  media: (id) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return p ? P.media(p, "(min-width: 1024px) 40vw, 100vw") : "";
  },
  art: (id) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return p ? illustrate(p.art, "a") : "";
  },
};

export function renderHtml(html: string): string {
  return html
    .replace(/<!--\s*@(\w+)(?:\s+([\w-]*))?\s*-->/g, (m, name: string, arg = "") => (blocks[name] ? blocks[name](arg) : m))
    .replace(/\{\{wa:([^}]+)\}\}/g, (_, t: string) => P.esc(P.waHref(t.trim())))
    .replace(/\{\{icon:([\w]+):?([^}]*)\}\}/g, (_, n: string, c: string) => icon(n, c || "w-5 h-5"))
    .replace(/\{\{whatsapp(?::([^}]*))?\}\}/g, (_, c?: string) => whatsappIcon(c || "w-5 h-5"))
    .replace(/\{\{star(?::([^}]*))?\}\}/g, (_, c?: string) => starFill(c || "w-4 h-4"))
    .replace(/\{\{google(?::([^}]*))?\}\}/g, (_, c?: string) => googleG(c || "w-5 h-5"))
    .replace(/\{\{(\w+)\}\}/g, (m, k: string) => (k in P.tokens ? P.esc(P.tokens[k]) : m));
}
