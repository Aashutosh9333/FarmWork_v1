/*
 * WHY THIS FILE EXISTS: Defines Tailwind content paths and FarmWork theme tokens.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Content globs for index.html/src, extend colors (FarmWork greens), fonts, breakpoints if needed.
 * WHAT DOES NOT GO HERE: Component CSS rules (index.css), business logic.
 * CONNECTED TO: index.css, all JSX classNames
 * BUILD PHASE / TODO ORDER: Phase 1 starter
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { farm: { dark:'#073B18', forest:'#0E5B24', mid:'#2E8B1E', lime:'#6CC408', gold:'#F59E0B' } } } },
  plugins: [],
};
