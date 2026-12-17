import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import preact from "@astrojs/preact";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [mdx(), preact()],
  build: {
    // Put the stylesheet in each page's <head> instead of a separate file.
    // It is about 7 KB compressed, and as a separate file it was the one
    // request the browser had to wait for before it could paint anything.
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Oldest browsers the production CSS is minified for: the versions
      // Tailwind 4 itself supports. Without this the minifier assumes the
      // newest browsers and may emit syntax these versions don't understand.
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox128",
        "safari16.4",
        "ios16.4",
      ],
    },
  },
});
