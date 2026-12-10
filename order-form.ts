/** Two-way "Order ready-made cake / Request custom design" form → WhatsApp (+ optional form endpoint). */
import { SITE, ORDER } from "../config";
import { productById } from "../data/catalog";
import { $, $$, esc, cleanPhone, openExternal, waHref, toast, setError } from "./util";
import { validate, wireFields, rememberCustomer, prettyDate } from "./forms";
import { nowIST, addDays } from "./time";

type Mode = "ready" | "custom";

export function initOrderForm() {
  const form = $<HTMLFormElement>("[data-order-form]");
  if (!form) return;

  const els = {
    name: $<HTMLInputElement>("#ofName", form)!,
    phone: $<HTMLInputElement>("#ofPhone", form)!,
    date: $<HTMLInputElement>("#ofDate", form)!,
    occasion: $<HTMLSelectElement>("#ofOccasion", form)!,
    ready: $<HTMLSelectElement>("[data-of-ready]", form)!,
    custom: $<HTMLSelectElement>("[data-of-custom]", form)!,
    address: $<HTMLTextAreaElement>("#ofAddress", form)!,
    pickup: $<HTMLInputElement>("[data-of-pickup]", form)!,
    notes: $<HTMLTextAreaElement>("#ofNotes", form)!,
    file: $<HTMLInputElement>("[data-of-file]", form)!,
    preview: $("[data-of-preview]", form)!,
    done: $("[data-of-done]", form)!,
  };
  const emptyPreview = els.preview.innerHTML;
  let mode: Mode = (form.dataset.defaultMode as Mode) ?? "ready";
  let image: File | null = null;

  const pick = (sel: string) => {
    const g = $(sel, form)!;
    const btns = $$("[data-value]", g);
    btns.forEach((b) => b.addEventListener("click", () => btns.forEach((x) => x.setAttribute("aria-checked", String(x === b)))));
    return () => btns.find((b) => b.getAttribute("aria-checked") === "true")?.dataset.value ?? "";
  };
  const weight = pick("[data-of-weight]");
  const egg = pick("[data-of-egg]");

  function setMode(m: Mode) {
    mode = m;
    $$("[data-of-mode]", form!).forEach((t) => t.setAttribute("aria-selected", String(t.dataset.ofMode === m)));
    els.ready.hidden = m !== "ready";
    els.custom.hidden = m !== "custom";
    els.ready.id = m === "ready" ? "ofType" : "ofTypeR";
    els.custom.id = m === "custom" ? "ofType" : "ofTypeC";
    $("[data-of-title]", form!)!.textContent = m === "ready" ? "Order a ready-made cake" : "Request a custom cake design";
    $("[data-of-sub]", form!)!.textContent =
      m === "ready"
        ? "Freshly baked, with 2-hour express delivery for same-day orders."
        : "Share your idea and a reference photo — we'll reply with a design and quote.";
    $("[data-of-wa-label]", form!)!.textContent = m === "ready" ? "Send order on WhatsApp" : "Get my quote on WhatsApp";
    const lead = m === "custom" ? ORDER.customLeadDays : 0;
    els.date.min = addDays(nowIST().day, lead).iso;
    if (els.date.value && els.date.value < els.date.min) els.date.value = els.date.min;
  }
  $$("[data-of-mode]", form).forEach((t) => t.addEventListener("click", () => setMode(t.dataset.ofMode as Mode)));

  els.pickup.addEventListener("change", () => {
    els.address.disabled = els.pickup.checked;
    els.address.placeholder = els.pickup.checked ? "Store pickup — S. Kolathur" : "House no., street, area, landmark";
    if (els.pickup.checked) setError(els.address, null);
  });

  /* Reference image */
  els.file.addEventListener("change", () => {
    const f = els.file.files?.[0] ?? null;
    if (f && f.size > 10 * 1024 * 1024) {
      toast("Please choose an image under 10 MB");
      els.file.value = "";
      return;
    }
    image = f;
    if (!f) {
      els.preview.innerHTML = emptyPreview;
      return;
    }
    const url = URL.createObjectURL(f);
    els.preview.innerHTML = `<img src="${url}" alt="Reference photo preview" class="absolute inset-0 w-full h-full object-cover rounded-2xl">
      <span class="absolute bottom-2 inset-x-2 rounded-full bg-white/95 text-[12px] font-semibold px-2 py-1 truncate">${esc(f.name)}</span>`;
  });

  /* Pre-select from links like custom-cakes.html?design=fondant-character#quote */
  const params = new URLSearchParams(location.search);
  const design = params.get("design");
  const p = design ? productById(design) : null;
  if (p) {
    const target = p.quote || p.custom ? "custom" : "ready";
    setMode(target);
    const sel = target === "ready" ? els.ready : els.custom;
    if ([...sel.options].some((o) => o.value === p.name)) sel.value = p.name;
  } else setMode(params.get("mode") === "custom" ? "custom" : mode);

  wireFields(els.name, els.phone);

  function collect() {
    const cake = (mode === "ready" ? els.ready : els.custom).value;
    const delivery = els.pickup.checked ? "Store pickup (S. Kolathur)" : els.address.value.trim();
    return { cake, delivery, phone: cleanPhone(els.phone.value)! };
  }

  function check(): boolean {
    const rules: Parameters<typeof validate>[0] = [
      [els.name, "name"],
      [els.phone, "phone"],
      [els.date, "date"],
    ];
    if (!els.pickup.checked) rules.push([els.address, "text"]);
    if (mode === "custom" && !image) rules.push([els.notes, "text"]);
    return validate(rules);
  }

  function message(): string {
    const d = collect();
    return [
      mode === "ready" ? "🎂 *Cake order — Just Cakes website*" : "🎨 *Custom cake design request — Just Cakes website*",
      "",
      `*Name:* ${els.name.value.trim()}`,
      `*Phone / WhatsApp:* ${d.phone}`,
      `*Delivery date:* ${prettyDate(els.date.value)}`,
      `*Occasion:* ${els.occasion.value}`,
      `*Cake type / flavour:* ${d.cake}`,
      `*Weight / tiers:* ${weight()}`,
      `*Egg preference:* ${egg()}`,
      `*Delivery:* ${d.delivery}`,
      els.notes.value.trim() ? `*Design notes:* ${els.notes.value.trim()}` : "",
      "",
      image ? "[Attaching my reference image]" : mode === "custom" ? "I'll share a reference photo here." : "",
    ]
      .filter((l, i, a) => l !== "" || (a[i - 1] !== "" && i < a.length - 1))
      .join("\n")
      .trim();
  }

  function showDone(html: string) {
    els.done.innerHTML = html;
    els.done.hidden = false;
    els.done.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!check()) return;
    rememberCustomer(els.name.value.trim(), collect().phone);
    const text = message();
    // On phones that can share files, send the photo and the details to WhatsApp together.
    if (image && navigator.canShare?.({ files: [image] })) {
      try {
        await navigator.share({ files: [image], text });
        showDone(`<strong class="text-wa-600">Shared!</strong> Pick the Just Cakes chat (${esc(SITE.phones[0].display)}) if WhatsApp asked where to send it.`);
        return;
      } catch (err) {
        if ((err as DOMException).name === "AbortError") return;
      }
    }
    openExternal(waHref(text));
    showDone(
      image
        ? `<strong class="text-wa-600">WhatsApp is opening with your details.</strong> Tap the 📎 in the chat to attach your reference photo, then send.`
        : `<strong class="text-wa-600">WhatsApp is opening with your details.</strong> Press send and we'll reply shortly.`
    );
  });

  /* Optional standard submission (SITE.formEndpoint) */
  $("[data-of-submit]", form)?.addEventListener("click", async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    if (!check()) return;
    const d = collect();
    const fd = new FormData();
    fd.append("type", mode === "ready" ? "Ready-made order" : "Custom design request");
    fd.append("name", els.name.value.trim());
    fd.append("phone", d.phone);
    fd.append("date", els.date.value);
    fd.append("occasion", els.occasion.value);
    fd.append("cake", d.cake);
    fd.append("weight", weight());
    fd.append("egg", egg());
    fd.append("delivery", d.delivery);
    fd.append("notes", els.notes.value.trim());
    if (image) fd.append("reference_image", image);
    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const res = await fetch(SITE.formEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      rememberCustomer(els.name.value.trim(), d.phone);
      showDone(`<strong class="text-wa-600">Request received.</strong> We'll call or WhatsApp you on ${esc(d.phone)} soon.`);
    } catch {
      toast("Couldn't send right now — please use WhatsApp");
    } finally {
      btn.disabled = false;
      btn.textContent = "Submit request";
    }
  });
}
