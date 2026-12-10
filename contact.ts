import "../scripts/app";
import { SITE } from "../config";
import { $, cleanPhone, openExternal, waHref, toast } from "../scripts/util";
import { validate, wireFields, rememberCustomer } from "../scripts/forms";
import { nowIST } from "../scripts/time";

/* Open-now indicator (Chennai time) */
const toMin = (t: string) => +t.split(":")[0] * 60 + +t.split(":")[1];
const m = nowIST().minutes;
const open = m >= toMin(SITE.hours.open) && m < toMin(SITE.hours.close);
const el = $("[data-open-now]");
if (el) {
  el.innerHTML = open
    ? `<span class="inline-flex items-center gap-1.5 text-wa-600"><span class="w-2 h-2 rounded-full bg-wa"></span>Open now</span>`
    : `<span class="inline-flex items-center gap-1.5 text-ink-soft"><span class="w-2 h-2 rounded-full bg-ink-soft"></span>Closed now · WhatsApp us anytime</span>`;
}

/* Contact form → WhatsApp */
const form = $<HTMLFormElement>("[data-contact-form]")!;
const name = $<HTMLInputElement>("#qName")!, phone = $<HTMLInputElement>("#qPhone")!, msg = $<HTMLTextAreaElement>("#qMsg")!;
wireFields(name, phone);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate([[name, "name"], [phone, "phone"], [msg, "text"]])) return;
  const p = cleanPhone(phone.value)!;
  rememberCustomer(name.value.trim(), p);
  const text = [
    "📩 *Message from the Just Cakes website*",
    "",
    `*Topic:* ${$<HTMLSelectElement>("#qTopic")!.value}`,
    `*Name:* ${name.value.trim()}`,
    `*Mobile:* ${p}`,
    "",
    msg.value.trim(),
  ].join("\n");
  openExternal(waHref(text));
  toast("Opening WhatsApp…");
});
