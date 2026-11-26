/**
 * One stylesheet for the public legal pages: the app's cream and ember, Poppins
 * headings with Inter text, a readable measure, light and dark, no scripts.
 * Reading pages are visited rarely and scanned, so motion stays minimal.
 */
export const STYLES = `
@font-face { font-family: "AO Poppins"; font-weight: 600; font-display: swap; src: url("/legal/fonts/Poppins-SemiBold.ttf") format("truetype"); }
@font-face { font-family: "AO Inter"; font-weight: 400; font-display: swap; src: url("/legal/fonts/Inter-Regular.ttf") format("truetype"); }
@font-face { font-family: "AO Inter"; font-weight: 600; font-display: swap; src: url("/legal/fonts/Inter-SemiBold.ttf") format("truetype"); }

:root {
  color-scheme: light dark;
  --canvas: #FFF7ED; --surface: #FFFFFF; --ink: #1C1410; --muted: #6B5B4F;
  --line: #F1E4D6; --border: #C9B4A1; --accent: #B93C0A; --tint: #FFEDD5;
  --warn-bg: #FEF3C7; --warn-ink: #92400E;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
}
@media (prefers-color-scheme: dark) {
  :root {
    --canvas: #17100C; --surface: #211813; --ink: #F8EDE4; --muted: #C3AD9D;
    --line: #38291F; --border: #5C4638; --accent: #FF9A6A; --tint: #3A2114;
    --warn-bg: #3A2A07; --warn-ink: #FCD97A;
  }
}

* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
body { margin: 0; background: var(--canvas); color: var(--ink); font: 400 16px/1.7 "AO Inter", system-ui, sans-serif; }
::selection { background: var(--tint); color: var(--ink); }
a { color: var(--accent); text-underline-offset: 3px; text-decoration-thickness: 1px; }
@media (hover: hover) and (pointer: fine) { a:hover { text-decoration-thickness: 2px; } }
a:focus-visible, summary:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 6px; }
h1, h2, h3, .brand { font-family: "AO Poppins", system-ui, sans-serif; font-weight: 600; text-wrap: balance; }
h1 { font-size: clamp(30px, 5vw, 42px); line-height: 1.15; letter-spacing: -0.02em; margin: 0 0 8px; }
h2 { font-size: 22px; line-height: 1.3; letter-spacing: -0.01em; margin: 0 0 12px; }
h3 { font-size: 17px; line-height: 1.4; margin: 24px 0 6px; }
p, ul, ol { margin: 0 0 14px; }
ul, ol { padding-left: 22px; }
li { margin-bottom: 6px; }
li::marker { color: var(--accent); }
b, strong { font-weight: 600; }
.skip { position: absolute; left: -999px; }
.skip:focus { left: 16px; top: 12px; z-index: 2; background: var(--surface); padding: 8px 14px; border-radius: 999px; }

.bar { border-bottom: 1px solid var(--line); background: var(--surface); }
.bar-in { max-width: 1040px; margin: 0 auto; padding: 10px 20px; display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; justify-content: space-between; }
.brand { font-size: 17px; }
.docs { display: flex; flex-wrap: wrap; gap: 4px; }
.docs a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 999px; color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 600; transition: transform 140ms var(--ease-out), background-color 140ms ease; }
.docs a:active { transform: scale(0.97); }
.docs a[aria-current="page"] { background: var(--tint); color: var(--accent); }
@media (hover: hover) and (pointer: fine) { .docs a:not([aria-current]):hover { background: var(--canvas); color: var(--ink); } }

.page { max-width: 1040px; margin: 0 auto; padding: 32px 20px 64px; }
.head { max-width: 68ch; margin-bottom: 28px; }
.meta { color: var(--muted); font-size: 14px; margin: 0; }
.lead { font-size: 17px; margin-top: 14px; }
.draft { background: var(--warn-bg); color: var(--warn-ink); padding: 12px 16px; border-radius: 14px; font-weight: 600; font-size: 15px; max-width: 68ch; }

.short { background: var(--surface); border: 1px solid var(--line); border-radius: 20px; padding: 8px 22px; margin: 0 0 36px; }
.short h2 { font-size: 18px; margin: 14px 0 4px; }
.short dl { margin: 0; }
.short div { display: grid; grid-template-columns: minmax(0, 15ch) minmax(0, 1fr); gap: 4px 24px; padding: 14px 0; border-top: 1px solid var(--line); }
.short div:first-child { border-top: 0; }
.short dt { font-weight: 600; }
.short dd { margin: 0; color: var(--muted); }

.cols { display: grid; gap: 28px; }
.toc a { display: block; color: var(--muted); text-decoration: none; padding: 6px 0; font-size: 14px; line-height: 1.45; }
@media (hover: hover) and (pointer: fine) { .toc a:hover { color: var(--accent); } }
.toc ol { list-style: none; margin: 0; padding: 0; }
.toc li { margin: 0; }
.toc-wide { display: none; }
.toc-small { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 0 16px; }
.toc-small summary { cursor: pointer; font-weight: 600; min-height: 48px; display: flex; align-items: center; justify-content: space-between; list-style: none; }
.toc-small summary::-webkit-details-marker { display: none; }
.toc-small summary::after { content: "+"; font-size: 22px; color: var(--accent); }
.toc-small[open] summary::after { content: "\\2212"; }
.toc-small ol { padding-bottom: 12px; }

.doc { max-width: 68ch; min-width: 0; }
section { padding: 28px 0; border-top: 1px solid var(--line); scroll-margin-top: 16px; }
section:first-of-type { border-top: 0; padding-top: 0; }
section:target h2 { color: var(--accent); }
.gist { background: var(--tint); border-radius: 14px; padding: 12px 16px; font-size: 15px; }
.gist b { color: var(--accent); }

table { width: 100%; border-collapse: collapse; margin: 6px 0 16px; font-size: 15px; line-height: 1.55; }
th, td { text-align: left; vertical-align: top; padding: 12px 14px 12px 0; border-bottom: 1px solid var(--line); }
th { color: var(--muted); font-size: 13px; font-weight: 600; border-bottom-color: var(--border); }
th:first-child, td:first-child { width: 44%; }
td:first-child { font-weight: 600; }
code { font-size: 0.9em; background: var(--surface); border: 1px solid var(--line); border-radius: 6px; padding: 1px 5px; }
@media (max-width: 620px) {
  .short div { grid-template-columns: 1fr; }
  table, tbody, tr, td, td:first-child { display: block; width: 100%; }
  thead { position: absolute; left: -999px; }
  tr { border: 1px solid var(--line); background: var(--surface); border-radius: 14px; padding: 8px 14px; margin-bottom: 10px; }
  td { border: 0; padding: 6px 0; }
  td:not(:first-child)::before { content: attr(data-label); display: block; color: var(--muted); font-size: 12px; font-weight: 600; }
}
.contact { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 16px 20px; }
.contact p { margin: 0 0 4px; }
footer { border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
footer p { max-width: 1040px; margin: 0 auto; padding: 20px; }

@media (min-width: 920px) {
  .cols { grid-template-columns: 220px minmax(0, 1fr); gap: 56px; }
  .toc-small { display: none; }
  .toc-wide { display: block; position: sticky; top: 24px; align-self: start; max-height: calc(100vh - 48px); overflow-y: auto; }
  .toc-wide h2 { font-size: 14px; margin-bottom: 8px; }
}
@media print {
  .bar, .toc, .skip { display: none; }
  body { background: #fff; color: #000; font-size: 11pt; }
  .cols { display: block; }
  section { break-inside: avoid-page; }
}
`;
