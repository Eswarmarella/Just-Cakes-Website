import "../scripts/app";
import { $, $$ } from "../scripts/util";
import { initOrderForm } from "../scripts/order-form";

/* Signature catalogue tabs */
const tabs = $$("[data-tab]");
const cards = $$("[data-catalog] [data-product]");
tabs.forEach((t) =>
  t.addEventListener("click", () => {
    const id = t.dataset.tab!;
    tabs.forEach((x) => {
      x.setAttribute("aria-selected", String(x === t));
      x.setAttribute("aria-current", String(x === t));
    });
    cards.forEach((c) => (c.hidden = id !== "all" && c.dataset.category !== id));
  })
);
$("[data-tabs]")?.addEventListener("keydown", (e) => {
  const i = tabs.indexOf(document.activeElement as HTMLElement);
  if (i < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
  next.focus();
  next.click();
});

initOrderForm();
