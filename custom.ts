import "../scripts/app";
import { PRODUCTS, startingPrice } from "../data/catalog";
import { media } from "../templates/partials";
import { whatsappIcon } from "../templates/icons";
import { $, esc, inr, waHref } from "../scripts/util";
import { initOrderForm } from "../scripts/order-form";

/* Design gallery: custom-quote and kids' theme cakes */
const designs = PRODUCTS.filter((p) => p.category === "custom" || p.category === "kids");
$("[data-styles]")!.innerHTML = designs
  .map((p) => {
    const from = startingPrice(p);
    return `
  <article class="group card overflow-hidden flex flex-col hover:shadow-lift hover:-translate-y-0.5 transition">
    <a href="?design=${p.id}#quote" class="illus-tile aspect-[16/11]" style="background:${p.tint}" aria-label="Get a quote for ${esc(p.name)}">${media(p, "(min-width: 1024px) 33vw, (min-width: 520px) 50vw, 100vw", "st")}</a>
    <div class="p-5 flex flex-col flex-1">
      <h3 class="text-lg font-bold">${esc(p.name)}</h3>
      <p class="text-ink-soft text-[15px] mt-1 flex-1">${esc(p.short)}</p>
      <p class="mt-3 font-bold">${from ? `${inr(from)} <span class="text-[13px] font-normal text-ink-soft">onwards</span>` : "Custom quote"}</p>
      <div class="mt-4 flex gap-2">
        ${p.quote ? `<a href="?design=${p.id}#quote" class="btn btn-dark min-h-11 flex-1 text-[14.5px]">Get a quote</a>` : `<button type="button" class="btn btn-dark min-h-11 flex-1 text-[14.5px]" data-customize="${p.id}">Quick buy</button>`}
        <a href="${waHref(`Hi Just Cakes! I'd like a quote for the ${p.name}.`)}" target="_blank" rel="noopener" class="btn btn-gold min-h-11 px-3.5" aria-label="Ask about ${esc(p.name)} on WhatsApp">${whatsappIcon("w-5 h-5")}</a>
      </div>
    </div>
  </article>`;
  })
  .join("");

initOrderForm();

/* In-page links (?design=…#quote) re-run the pre-selection without a reload */
document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="?"]');
  if (!a) return;
  e.preventDefault();
  const url = new URL(a.href);
  history.replaceState(null, "", url.search + url.hash);
  const form = $("[data-order-form]")!;
  form.replaceWith(form.cloneNode(true));
  initOrderForm();
  $("#quote")!.scrollIntoView({ behavior: "smooth" });
});
