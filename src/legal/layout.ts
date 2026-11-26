/** The shared frame of every legal page: header, short version, contents, sections. */
import { OWNER, isDraft } from "./owner";
import { STYLES } from "./styles";

export type Section = {
  id: string;
  title: string;
  /** One plain-language line summing the section up. */
  gist?: string;
  html: string;
};

export type LegalPage = {
  slug: string;
  title: string;
  nav: string;
  lead: () => string;
  /** The short version: question and answer pairs shown before the detail. */
  short?: () => [string, string][];
  sections: () => Section[];
};

export const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

/** A table that turns into labelled blocks on a phone. */
export const table = (head: string[], rows: string[][]) =>
  `<table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => `<td data-label="${head[i]}">${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;

export const contact = () => `<div class="contact">
<p><b>${OWNER.company}</b></p><p>${OWNER.address}</p><p>Email: ${OWNER.email}</p>
<p>Grievance officer: ${OWNER.grievanceOfficer} (same email and address)</p></div>`;

export const renderPage = (page: LegalPage, all: LegalPage[]) => {
  const sections = page.sections();
  const short = page.short?.() ?? [];
  const toc = `<ol>${sections.map((s, i) => `<li><a href="#${s.id}">${i + 1}. ${s.title}</a></li>`).join("")}</ol>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page.title} · All Orders</title>
<style>${STYLES}</style>
</head>
<body>
<a class="skip" href="#content">Skip to the text</a>
<header class="bar"><div class="bar-in"><span class="brand">All Orders</span>
<nav class="docs" aria-label="Legal pages">${all
    .map((p) => `<a href="/legal/${p.slug}"${p.slug === page.slug ? ' aria-current="page"' : ""}>${p.nav}</a>`)
    .join("")}</nav></div></header>
<div class="page" id="content">
<div class="head">
<h1>${page.title}</h1>
<p class="meta">Effective ${OWNER.effectiveDate} · Version ${OWNER.version}</p>
<p class="lead">${page.lead()}</p>
</div>
${isDraft() ? '<p class="draft">Draft. Not yet in effect: details in [brackets] are still to be filled in.</p>' : ""}
${
  short.length
    ? `<div class="short"><h2>The short version</h2><dl>${short.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl></div>`
    : ""
}
<div class="cols">
<nav class="toc toc-wide" aria-label="On this page"><h2>On this page</h2>${toc}</nav>
<main class="doc">
<details class="toc toc-small"><summary>On this page</summary>${toc}</details>
${sections
  .map(
    (s, i) =>
      `<section id="${s.id}"><h2>${i + 1}. ${s.title}</h2>${s.gist ? `<p class="gist"><b>In short:</b> ${s.gist}</p>` : ""}${s.html}</section>`
  )
  .join("\n")}
</main>
</div>
</div>
<footer><p>All Orders is published by ${OWNER.company}. Shop names and logos belong to their owners.</p></footer>
</body></html>`;
};
