import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { OWNER, isDraft } from "./owner";
import { renderPage } from "./layout";
import { LEGAL_PAGES } from "./pages";

const page = (slug: string) => renderPage(LEGAL_PAGES.find((p) => p.slug === slug)!, LEGAL_PAGES);

describe("legal pages", () => {
  it("publishes the three pages the app and stores link to", () => {
    assert.deepEqual(LEGAL_PAGES.map((p) => p.slug), ["privacy", "terms", "delete-account"]);
  });
  it("states Google's Limited Use commitment and read-only access", () => {
    assert.match(page("privacy"), /Limited Use requirements/);
    assert.match(page("privacy"), /read-only/);
    assert.match(page("privacy"), /api-services-user-data-policy/);
  });
  it("says how to delete an account", () => {
    assert.match(page("delete-account"), /Delete account/);
  });
  it("is marked as a draft while owner details are placeholders", () => {
    assert.equal(isDraft(), Object.values(OWNER).some((v) => v.startsWith("[")));
    assert.equal(page("terms").includes('class="draft"'), isDraft());
  });
  it("links every contents entry to a section, with no repeated ids", () => {
    for (const { slug } of LEGAL_PAGES) {
      const html = page(slug);
      const ids = [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(new Set(ids).size, ids.length);
      for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(target === "content" || ids.includes(target), `${slug}: #${target}`);
      }
    }
  });
  it("marks the page you are on and loads nothing from third parties", () => {
    assert.match(page("terms"), /href="\/legal\/terms" aria-current="page"/);
    assert.doesNotMatch(page("privacy"), /<script|fonts\.googleapis|<link /);
  });
});
