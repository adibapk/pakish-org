import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getAllInsights } from "@/lib/insights/utils";
import type { InsightBlock } from "@/lib/insights/types";
import { getLocalizedBasePaths } from "../config";
import { INSIGHT_TRANSLATIONS, getLocalizedInsight } from "./index";
import { INSIGHTS_UI } from "./ui";

const URDU = /[؀-ۿ]/;
const LINK = /\[[^\]]+\]\(([^)]+)\)/g;

function blockText(block: InsightBlock): string[] {
  return block.type === "ul" ? block.items : [block.content];
}

function hrefs(texts: string[]): string[] {
  return texts.flatMap((text) => [...text.matchAll(LINK)].map((match) => match[1]));
}

function digits(text: string): string[] {
  // Numbers inside links are URLs, compared separately. "1-to-1" and "B2B"
  // are terms (ون ٹو ون / کاروباری), not facts.
  return (text.replace(LINK, "").replace(/1-to-1|\bB2B\b/g, "").match(/\d+/g) ?? []).sort();
}

describe("insights translations", () => {
  const articles = getAllInsights();

  it("translates every article into Roman Urdu and Urdu", () => {
    assert.equal(Object.keys(INSIGHT_TRANSLATIONS).length, articles.length);
    for (const article of articles) {
      const set = INSIGHT_TRANSLATIONS[article.slug];
      assert.ok(set, `missing translations for ${article.slug}`);
      for (const locale of ["rur", "ur"] as const) {
        const tr = set[locale];
        assert.ok(tr.title && tr.seoTitle && tr.description && tr.excerpt && tr.directAnswer, `${article.slug}/${locale} missing fields`);
        assert.ok(tr.description.length <= 160, `${article.slug}/${locale} description too long`);
        assert.ok(tr.seoTitle.length <= 65, `${article.slug}/${locale} title too long`);
      }
    }
  });

  it("keeps the same block structure, links and numbers as English", () => {
    for (const article of articles) {
      for (const locale of ["rur", "ur"] as const) {
        const tr = INSIGHT_TRANSLATIONS[article.slug][locale];
        const label = `${article.slug}/${locale}`;
        assert.equal(tr.sections.length, article.sections.length, `${label} block count`);
        tr.sections.forEach((block, index) => {
          const source = article.sections[index];
          assert.equal(block.type, source.type, `${label} block ${index} type`);
          if (block.type === "ul" && source.type === "ul") {
            assert.equal(block.items.length, source.items.length, `${label} block ${index} items`);
          }
          assert.deepEqual(hrefs(blockText(block)), hrefs(blockText(source)), `${label} block ${index} links`);
          assert.deepEqual(digits(blockText(block).join(" ")), digits(blockText(source).join(" ")), `${label} block ${index} numbers`);
        });
        assert.equal(tr.faq?.length ?? 0, article.faq?.length ?? 0, `${label} faq count`);
      }
    }
  });

  it("uses Urdu script for Urdu and Latin script for Roman Urdu", () => {
    for (const article of articles) {
      const { rur, ur } = INSIGHT_TRANSLATIONS[article.slug];
      assert.match(ur.title, URDU, article.slug);
      assert.doesNotMatch(rur.title, URDU, article.slug);
      for (const block of rur.sections) blockText(block).forEach((text) => assert.doesNotMatch(text, URDU, article.slug));
    }
    assert.match(INSIGHTS_UI.ur.indexH1, URDU);
  });

  it("registers the index and every article as localized paths", () => {
    const paths = getLocalizedBasePaths();
    assert.ok(paths.includes("/insights"));
    for (const article of articles) assert.ok(paths.includes(`/insights/${article.slug}`), article.slug);
  });

  it("merges translations with English metadata", () => {
    const article = articles[0];
    const localized = getLocalizedInsight(article.slug, "ur");
    assert.ok(localized);
    assert.equal(localized.publishedAt, article.publishedAt);
    assert.deepEqual(localized.externalSources, article.externalSources);
    assert.notEqual(localized.title, article.title);
  });
});
