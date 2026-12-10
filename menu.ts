import "../scripts/app";
import { $, $$ } from "../scripts/util";

const input = $<HTMLInputElement>("[data-search-input]")!;
const filters = { eggless: false, express: false };
const cards = $$("[data-product]");
const sections = $$("[data-menu-section]");
const chips = $$<HTMLAnchorElement>("[data-chip]");
const empty = $("[data-empty]")!;

function apply() {
  const q = input.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach((c) => {
    const ok =
      (!q || c.dataset.search!.includes(q)) &&
      (!filters.eggless || c.dataset.eggless === "1") &&
      (!filters.express || c.dataset.express === "1");
    c.hidden = !ok;
    if (ok) shown++;
  });
  sections.forEach((s) => {
    const any = $$("[data-product]", s).some((c) => !c.hidden);
    s.hidden = !any;
    chips.find((ch) => ch.dataset.chip === s.dataset.menuSection)!.hidden = !any;
  });
  empty.hidden = shown > 0;
}
input.addEventListener("input", apply);
$$("[data-filter]").forEach((b) =>
  b.addEventListener("click", () => {
    const k = b.dataset.filter as keyof typeof filters;
    filters[k] = !filters[k];
    b.setAttribute("aria-pressed", String(filters[k]));
    apply();
  })
);
$("[data-reset]")?.addEventListener("click", () => {
  input.value = "";
  filters.eggless = filters.express = false;
  $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", "false"));
  apply();
  input.focus();
});

/* Scroll-spy for the category chips */
const chipBar = $("[data-chips]")!;
function setActive(id: string) {
  chips.forEach((c) => {
    const on = c.dataset.chip === id;
    c.setAttribute("aria-current", String(on));
    if (on) chipBar.scrollTo({ left: c.offsetLeft - 16, behavior: "smooth" });
  });
}
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActive((vis[0].target as HTMLElement).dataset.menuSection!);
    },
    { rootMargin: "-140px 0px -60% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}
if (sections[0]) setActive(location.hash.slice(1) || sections[0].dataset.menuSection!);
