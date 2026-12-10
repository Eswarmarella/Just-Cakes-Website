import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { renderHtml } from "./src/templates/render";

const LOCAL_PHOTOS = process.env.LOCAL_PHOTOS === "1";
(globalThis as { __LOCAL_PHOTOS__?: boolean }).__LOCAL_PHOTOS__ = LOCAL_PHOTOS;

const pages = ["index", "menu", "custom-cakes", "about", "contact", "checkout", "404"];

export default defineConfig({
  base: "./", // relative URLs: works on any host or sub-folder
  define: { __LOCAL_PHOTOS__: JSON.stringify(LOCAL_PHOTOS) },
  publicDir: LOCAL_PHOTOS ? "preview-public" : "public",
  plugins: [
    tailwindcss(),
    {
      name: "partials",
      transformIndexHtml: { order: "pre", handler: (html) => renderHtml(html) },
    },
  ],
  build: {
    target: "es2019",
    rollupOptions: { input: Object.fromEntries(pages.map((p) => [p, resolve(__dirname, `${p}.html`)])) },
  },
});
