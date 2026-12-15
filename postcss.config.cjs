// Tailwind 3 runs as a PostCSS plugin, with its settings in tailwind.config.cjs.
// This replaces the @astrojs/tailwind integration, which only supports Astro
// up to v5. It registered these same two plugins and injected the @tailwind
// directives that now live in src/styles/global.css.
module.exports = {
  plugins: [require("tailwindcss"), require("autoprefixer")],
};
