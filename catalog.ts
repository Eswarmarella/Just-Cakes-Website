/**
 * MENU — edit names, prices and descriptions here.
 * Prices marked ⚠ are placeholders based on the "onwards" prices you gave; adjust per size.
 *
 * Photos: put a real photo in /public/images (e.g. /public/images/pinata.jpg) and set
 * `photo: "images/pinata.jpg"`. Until then a matching illustration is shown.
 */
import type { Art } from "../templates/illustrations";
import type { Photo } from "./images";

export type SizeOption = { key: string; label: string; sub: string; kg: number; price: number };

export type CategoryId = "pinata" | "custom" | "chocolate" | "fruit-cream" | "kids" | "pastries";

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  short: string;
  desc: string;
  /** Empty for "custom quote" items */
  sizes: SizeOption[];
  art: Art;
  tint: string;
  bestseller?: boolean;
  badge?: string;
  /** Ready to dispatch with 2-hour express delivery */
  express?: boolean;
  eggless?: boolean;
  message?: boolean;
  /** Made to order — needs ORDER.customLeadDays */
  custom?: boolean;
  /** Price on request — "Get a quote" instead of "Quick buy" */
  quote?: boolean;
  fromPrice?: boolean;
  unit?: "kg" | "box" | "piece";
  /** Real photo (falls back to the illustration if it can't load) */
  photo?: Photo;
};

export type Category = { id: CategoryId; name: string; short: string; blurb: string; art: Art; tint: string; photo?: Photo };

const cake = (p05: number, p1: number, p15?: number, p2?: number): SizeOption[] => [
  { key: "0.5", label: "½ kg", sub: "Serves 5–6", kg: 0.5, price: p05 },
  { key: "1", label: "1 kg", sub: "Serves 10–12", kg: 1, price: p1 },
  { key: "1.5", label: "1.5 kg", sub: "Serves 15–18", kg: 1.5, price: p15 ?? Math.round((p1 * 1.5) / 10) * 10 },
  { key: "2", label: "2 kg", sub: "Serves 20–24", kg: 2, price: p2 ?? p1 * 2 - 50 },
];
const box = (unitName: string, base: number, sizes = [6, 12]): SizeOption[] =>
  sizes.map((n, i) => ({
    key: String(n),
    label: `Box of ${n}`,
    sub: unitName,
    kg: n / 12,
    price: i === 0 ? base : Math.round((base * (n / sizes[0]) * 0.95) / 10) * 10,
  }));

export const CATEGORIES: Category[] = [
  { id: "pinata", name: "Piñata & Hammer Cakes", short: "Piñata cakes", blurb: "Smash-to-reveal 3D chocolate shells", art: { kind: "pinata" }, tint: "#FBE3E8" },
  { id: "custom", name: "Custom Theme Cakes", short: "Theme cakes", blurb: "Multi-tier, fondant & wedding designs", photo: { pexels: 32827377, alt: "Butterfly-themed birthday cake" }, art: { kind: "tiered", sponge: "#F7C6D9", top: "#FFFFFF", accent: "#E5B94E", deco: "butterflies" }, tint: "#F6E9F7" },
  { id: "chocolate", name: "Chocolate Truffle", short: "Chocolate", blurb: "Truffle, choco-chip & death by chocolate", photo: { pexels: 34802628, alt: "Chocolate truffle cake" }, art: { kind: "cake", sponge: "#4A2318", top: "#2B120C", drip: "#2B120C", topping: "truffles" }, tint: "#F6E7E1" },
  { id: "fruit-cream", name: "Fresh Fruit & Cream", short: "Fruit & cream", blurb: "Mixed fruit, pineapple & mango gateaux", photo: { pexels: 1684039, alt: "Fresh fruit celebration cake" }, art: { kind: "cake", sponge: "#FFF4E6", top: "#FFFFFF", topping: "fruits" }, tint: "#FFF1D6" },
  { id: "kids", name: "Kids Birthday Special", short: "Kids' cakes", blurb: "Cartoon, superhero & photo-print cakes", photo: { pexels: 17939214, alt: "Kids teddy bear theme cake" }, art: { kind: "cake", sponge: "#FFFFFF", top: "#FFFFFF", topping: "hero", band: "#9ED8F0" }, tint: "#E2F2FB" },
  { id: "pastries", name: "Pastries & Desserts", short: "Pastries", blurb: "Pastries, brownies, jar & bento cakes", photo: { pexels: 30924034, alt: "Chocolate brownies" }, art: { kind: "pastry", sponge: "#4A2318", cream: "#FFF4E6", top: "#3A1A12" }, tint: "#F3E6D8" },
];

export const PRODUCTS: Product[] = [
  // ── Piñata
  { id: "heart-pinata", name: "3D Chocolate Heart Piñata Cake", category: "pinata", bestseller: true, badge: "Trending", express: true, eggless: true, message: true,
    short: "Geometric chocolate heart with a wooden mallet. Smash to reveal the cake.",
    desc: "A faceted 3D chocolate heart shell over a fresh cake, served with a wooden mallet. Smash it open for the big reveal — perfect for birthdays, anniversaries and proposals.",
    sizes: [
      { key: "0.5", label: "½ kg", sub: "Serves 4–6", kg: 0.5, price: 799 },
      { key: "1", label: "1 kg", sub: "Serves 10–12", kg: 1, price: 1399 },
    ], fromPrice: true, tint: "#FBE3E8", art: { kind: "pinata" } },
  { id: "pink-heart-pinata", name: "Pink Heart Piñata Cake", category: "pinata", express: true, eggless: true, message: true,
    short: "Pink chocolate heart shell with a hidden surprise inside.",
    desc: "The same smash-to-reveal piñata in pink chocolate. Add a message and we'll hide it inside.",
    sizes: [
      { key: "0.5", label: "½ kg", sub: "Serves 4–6", kg: 0.5, price: 849 },
      { key: "1", label: "1 kg", sub: "Serves 10–12", kg: 1, price: 1449 },
    ], fromPrice: true, tint: "#FDEFF3", art: { kind: "pinata", shell: "#E77A9A" } },

  // ── Custom theme (quote)
  { id: "butterfly-princess", name: "Multi-Tier Butterfly & Princess Cake", category: "custom", badge: "Custom quote", custom: true, quote: true, eggless: true,
    short: "Fairy-tale multi-tier birthday cakes with butterflies and crowns.",
    desc: "Two- and three-tier birthday cakes with butterflies, crowns and your colour palette. Fondant or buttercream finish.",
    sizes: [], tint: "#F6E9F7", photo: { pexels: 32827377, alt: "Purple birthday cake decorated with butterflies and a custom topper" },
    art: { kind: "tiered", sponge: "#F7C6D9", top: "#FFFFFF", accent: "#E5B94E", deco: "butterflies" } },
  { id: "fondant-character", name: "Fondant & Designer Tier Cake", category: "custom", badge: "Custom quote", custom: true, quote: true, eggless: true,
    short: "Fondant characters, toppers and gold-leaf tiers, designed with you.",
    desc: "Characters, figurines, toppers and gold-leaf detailing in fondant or buttercream, on a flavour of your choice.",
    sizes: [], tint: "#E2F2FB", photo: { pexels: 4571131, alt: "Multi-tier birthday cake decorated with gold leaves and a Happy Birthday topper" },
    art: { kind: "tiered", sponge: "#9ED8F0", top: "#FFFFFF", accent: "#FFC94A" } },
  { id: "wedding-tier", name: "Wedding & Engagement Tier Cake", category: "custom", badge: "Custom quote", custom: true, quote: true, eggless: true,
    short: "Elegant tiered cakes for weddings, engagements and receptions.",
    desc: "Elegant multi-tier cakes with florals, gold detailing and monograms — designed with you for the big day.",
    sizes: [], tint: "#FBF1E3", photo: { pexels: 34596959, alt: "Three-tier white wedding cake on a gold stand" },
    art: { kind: "tiered", sponge: "#FFF7EC", top: "#FFFFFF", accent: "#D4A359" } },

  // ── Chocolate truffle
  { id: "chocolate-truffle", name: "Signature Dark Chocolate Truffle", category: "chocolate", bestseller: true, badge: "Customer favourite", express: true, eggless: true, message: true,
    short: "Moist chocolate sponge, silky dark truffle ganache.",
    desc: "Our most-loved cake. Layers of moist chocolate sponge filled and glazed with dark-chocolate truffle ganache.",
    sizes: cake(499, 949), fromPrice: true, tint: "#F6E7E1",
    photo: { pexels: 34802628, alt: "Chocolate truffle cake topped with strawberries and chocolate truffles" },
    art: { kind: "cake", sponge: "#4A2318", top: "#2B120C", drip: "#2B120C", topping: "truffles" } },
  { id: "choco-chip-overload", name: "Choco-Chip Overload", category: "chocolate", express: true, eggless: true, message: true,
    short: "Chocolate cake loaded with chips inside and out.",
    desc: "Chocolate sponge and ganache loaded with chocolate chips in every layer and on top.",
    sizes: cake(549, 999), tint: "#F2E4DC",
    photo: { pexels: 10510747, alt: "Chocolate drip cake loaded with chocolates and sweets" },
    art: { kind: "cake", sponge: "#5A2C1E", top: "#3A1A12", drip: "#3A1A12", topping: "chips" } },
  { id: "death-by-chocolate", name: "Death by Chocolate", category: "chocolate", eggless: true, message: true,
    short: "Triple chocolate, extra ganache, chocolate shards.",
    desc: "For serious chocolate lovers: chocolate sponge, chocolate mousse, ganache and chocolate shards.",
    sizes: cake(599, 1099), tint: "#EEDFD8",
    photo: { pexels: 4109998, alt: "Rich chocolate mousse cake topped with truffles" },
    art: { kind: "cake", sponge: "#3B1B12", top: "#22100A", drip: "#22100A", topping: "shards" } },
  { id: "choco-vanilla", name: "Choco Vanilla Cake", category: "chocolate", bestseller: true, badge: "Family pick", express: true, eggless: true, message: true,
    short: "Vanilla sponge with chocolate cream.",
    desc: "Soft vanilla sponge layered with chocolate cream and a chocolate drip — kids and grown-ups both agree on this one.",
    sizes: cake(499, 949), tint: "#FBEEDD",
    photo: { pexels: 8308593, alt: "Chocolate drip cake with chocolate and vanilla cream topping" },
    art: { kind: "cake", sponge: "#F7E2BF", top: "#FFF8EC", drip: "#4A2318", topping: "chips" } },

  // ── Fresh fruit & cream
  { id: "mixed-fruit", name: "Exotic Fresh Mixed Fruit Celebration Cake", category: "fruit-cream", bestseller: true, express: true, eggless: true, message: true,
    short: "Fresh whipped cream loaded with seasonal fruit.",
    desc: "Light vanilla sponge, fresh whipped cream and a crown of seasonal fruits. Not too sweet.",
    sizes: cake(549, 999), fromPrice: true, tint: "#FFF1D6",
    photo: { pexels: 1684039, alt: "Fresh fruit-topped celebration cake with candles" },
    art: { kind: "cake", sponge: "#FFF4E6", top: "#FFFFFF", topping: "fruits" } },
  { id: "pineapple-mango", name: "Pineapple & Mango Gateaux", category: "fruit-cream", express: true, eggless: true, message: true,
    short: "Tropical pineapple and mango cream layers.",
    desc: "Vanilla sponge soaked in pineapple syrup, layered with mango and pineapple cream.",
    sizes: cake(549, 999), fromPrice: true, tint: "#FFF4D0",
    photo: { pexels: 27502141, alt: "Cream cake topped with mango and flowers" },
    art: { kind: "cake", sponge: "#FFE8A3", top: "#FFF8E1", drip: "#F4B63F", topping: "tropical" } },
  { id: "black-forest", name: "Black Forest", category: "fruit-cream", express: true, eggless: true, message: true,
    short: "Chocolate sponge, whipped cream, cherries.",
    desc: "The classic: chocolate sponge, fresh whipped cream, cherries and chocolate shavings.",
    sizes: cake(499, 899), tint: "#F8E6E6",
    photo: { pexels: 8802102, alt: "Black Forest cake with whipped cream and cherries on a cake stand" },
    art: { kind: "cake", sponge: "#FFFFFF", top: "#FFFFFF", band: "#4A2318", topping: "cherries" } },

  // ── Kids
  { id: "cartoon-cake", name: "Cartoon & Superhero Theme Cake", category: "kids", badge: "Kids' favourite", custom: true, eggless: true, message: true, fromPrice: true,
    short: "Teddy bears, animals, cartoons or superheroes — toppers in their colours.",
    desc: "Tell us the character and colours. Final price depends on the design — we'll confirm on WhatsApp.",
    sizes: cake(899, 1599), tint: "#FFF4D6",
    photo: { pexels: 17939214, alt: "Kids birthday cake with a teddy bear topper" },
    art: { kind: "cake", sponge: "#FFFFFF", top: "#FFFFFF", topping: "hero", band: "#FFD166" } },
  { id: "first-birthday", name: "First Birthday Cake", category: "kids", custom: true, eggless: true, message: true, fromPrice: true,
    short: "Soft colours, rosettes and a big number one.",
    desc: "A pastel celebration cake with piped rosettes, gold details and a number topper for baby's first birthday.",
    sizes: cake(849, 1499), tint: "#FDE8EE",
    photo: { pexels: 851204, alt: "Pink first birthday cake with rosette frosting and gold decorations" },
    art: { kind: "cake", sponge: "#FFFFFF", top: "#FFFFFF", topping: "rosettes", band: "#F7B6C8", accent: "#E5B94E" } },
  { id: "photo-cake", name: "Photo-Print Celebration Cake", category: "kids", custom: true, eggless: true, message: true,
    short: "Your favourite photo, printed edible.",
    desc: "Any flavour with your photo printed on edible sheet. Send the photo on WhatsApp after ordering.",
    sizes: cake(699, 1249), tint: "#FDEFE3",
    art: { kind: "cake", sponge: "#FFFFFF", top: "#FFFFFF", topping: "photo", band: "#F4A6B6" } },

  // ── Pastries & desserts
  { id: "pastries", name: "Assorted Pastries", category: "pastries", express: true, eggless: true,
    short: "Truffle, black forest, butterscotch & more.",
    desc: "A box of freshly made pastries. Tell us your favourite flavours in the notes.",
    sizes: box("Pastries", 360, [4, 8, 12]), unit: "box", tint: "#F3E6D8",
    photo: { pexels: 19651307, alt: "Plates of assorted cake slices and pastries" },
    art: { kind: "pastry", sponge: "#4A2318", cream: "#FFF4E6", top: "#3A1A12" } },
  { id: "fudge-brownies", name: "Rich Fudge Brownies", category: "pastries", bestseller: true, badge: "Box of 6", express: true, eggless: true,
    short: "Dense, fudgy, crackly-top brownies.",
    desc: "Dense, fudgy chocolate brownies with a crackly top. Perfect for return gifts and office treats.",
    sizes: box("Brownies", 300, [6, 12, 24]), unit: "box", tint: "#EFE4D6",
    photo: { pexels: 30924034, alt: "Stack of rich homemade chocolate brownies" },
    art: { kind: "brownie", nuts: true } },
  { id: "cupcakes", name: "Cupcakes", category: "pastries", express: true, eggless: true,
    short: "Chocolate or vanilla, with swirled cream.",
    desc: "Soft cupcakes with swirled cream frosting. Mention flavours in the notes.",
    sizes: box("Cupcakes", 240, [6, 12]), unit: "box", tint: "#FDE8EE",
    photo: { unsplash: "photo-1759524322924-2024f209a011", alt: "Chocolate cupcakes topped with swirls of frosting" },
    art: { kind: "cupcake", cream: "#F7A8BE" } },
  { id: "bento-cake", name: "Bento Lunchbox Cake", category: "pastries", badge: "New", express: true, eggless: true, message: true,
    short: "Mini 300 g cake in a lunchbox. Cute & personal.",
    desc: "A mini 300 g cake in a lunchbox with a short message — a small surprise for two.",
    sizes: [{ key: "300g", label: "300 g", sub: "Serves 2–3", kg: 0.3, price: 349 }], tint: "#FDEBEF",
    photo: { pexels: 18411610, alt: "Flower-shaped bento cake in a takeaway box" },
    art: { kind: "bento", cream: "#F9C6D3" } },
  { id: "jar-cake", name: "Jar Cakes", category: "pastries", express: true, eggless: true,
    short: "Layered cake & cream in a jar.",
    desc: "Layered sponge and cream in a jar. Choose chocolate, red velvet or butterscotch in the notes.",
    sizes: [
      { key: "1", label: "1 jar", sub: "Single", kg: 0.15, price: 129 },
      { key: "4", label: "4 jars", sub: "Pack", kg: 0.6, price: 469 },
    ], unit: "piece", tint: "#EAF1E4",
    photo: { pexels: 264731, alt: "Chocolate cake in a glass jar" },
    art: { kind: "jar", sponge: "#4A2318", cream: "#FFF4E6" } },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const isCake = (p: Product) => !p.unit || p.unit === "kg";
export const startingPrice = (p: Product) => (p.sizes.length ? Math.min(...p.sizes.map((s) => s.price)) : null);
