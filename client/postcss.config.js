/*
 * WHY THIS FILE EXISTS: PostCSS pipeline so Tailwind/autoprefixer process CSS.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Tailwind + autoprefixer plugins.
 * WHAT DOES NOT GO HERE: Theme values (tailwind.config.js), component styles.
 * CONNECTED TO: index.css, tailwind.config.js
 * BUILD PHASE / TODO ORDER: Phase 1 starter
 */

export default { plugins: { tailwindcss: {}, autoprefixer: {} } };
