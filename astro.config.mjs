import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  integrations: [mdx(), preact()],
  vite: {
    build: {
      // Oldest browsers the production CSS must still work in. Without this,
      // the CSS minifier assumes the newest browsers and rewrites the
      // breakpoints as `@media (width >= 768px)`, which Safari before 16.4
      // ignores, so older iPhones, iPads and Macs lose every sm:/md:/lg: style.
      cssTarget: ["chrome90", "edge90", "firefox115", "safari14", "ios14"],
    },
  },
});
