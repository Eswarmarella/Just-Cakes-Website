# Just Cakes — website

Multi-page, mobile-first website for **Just Cakes**, S. Kolathur, Kovilambakkam, Chennai.
Built with Vite + TypeScript + Tailwind CSS (compiled; no CDNs). Self-hosted fonts.
Output is plain static HTML/CSS/JS, so it can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, Hostinger, GoDaddy…).

## Pages
| Page | File |
|---|---|
| Home (hero, metrics, signature catalogue, 3 steps, two-way order form) | `index.html` |
| Signature menu (all categories, search, eggless / 2-hr express filters) | `menu.html` |
| Custom theme cakes + party orders + quote form | `custom-cakes.html` |
| About us | `about.html` |
| Contact, map, delivery areas, FAQ | `contact.html` |
| Cart checkout → UPI → WhatsApp | `checkout.html` |
| Not found | `404.html` |

## Edit your details (no coding needed beyond these files)
- **`src/config.ts`** — WhatsApp number (all orders go here: +91 74012 02609), call numbers, **UPI ID**, address, hours, Google review link, delivery areas & fees, time slots, eggless charge, add-ons, optional form endpoint.
- **`src/data/catalog.ts`** — categories, cakes, sizes and prices.
- **`src/data/content.ts`** — Google reviews (real ones only) and FAQs.

### Photos
Product and page photos are hot-linked stock images from Pexels and Unsplash (free for commercial use),
listed in `src/data/images.ts` and `src/data/catalog.ts`. Every photo sits over a matching illustration,
so a slow or blocked image never shows as broken.

**Replace the stock photos with photos of your own cakes as soon as you can** — customers expect to see
what they will receive. Put files in `public/images/` (e.g. `public/images/heart-pinata.jpg`, ~1200×960)
and set `photo: { local: "images/heart-pinata.jpg", alt: "3D chocolate heart piñata cake" }` on the product.
The piñata and photo-print cakes have no matching stock photo, so they show illustrations until you add yours.

### Receive form submissions by email too (optional)
Create a free form at formspree.io (or web3forms.com), paste its URL into `SITE.formEndpoint` in `config.ts`.
A “Submit request” button then appears next to “Send on WhatsApp”, and reference images are attached to the email.

## Run & publish
```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in /dist — upload the contents of /dist to your host
```
Also update `SITE.url` in `config.ts`, and the domain in `public/robots.txt` and `public/sitemap.xml`.

## How ordering works
- **Quick buy** → choose weight, eggless, message, add-ons → cart → checkout (pickup/delivery, area fee, date & slot in Chennai time with 2-hour preparation) → UPI QR / “Pay with UPI app” → WhatsApp message with the full order and a reminder to attach the payment screenshot.
- **Order on WhatsApp** buttons on every cake open a pre-filled chat.
- **Two-way form** (ready-made order / custom design request) sends every field to WhatsApp. On phones that support it, the reference photo is shared to WhatsApp together with the details.

### Preview build with bundled photos (optional)
Some hosts and preview tools block images from other websites. `npm run build:preview` downloads every
photo into the build (`dist-preview/`) so it works there too. For your real website use `npm run build`.
