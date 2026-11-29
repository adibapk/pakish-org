import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getCourseSlugs } from "@/lib/courses";
import { languageAlternates, localizePath, parseLocalePath } from "./config";
import { SITE_COPY } from "./content";
import { COURSES_RUR, COURSES_UR } from "./courses";

describe("i18n", () => {
  it("translates every course in Roman Urdu and Urdu", () => {
    for (const slug of getCourseSlugs()) {
      for (const table of [COURSES_RUR, COURSES_UR]) {
        const tr = table[slug];
        assert.ok(tr, `missing translation for ${slug}`);
        assert.ok(tr.title && tr.summary && tr.duration && tr.outcomes.length >= 4 && tr.whoFor.length >= 3);
      }
    }
  });

  it("uses Urdu script for Urdu and Latin script for Roman Urdu", () => {
    assert.match(SITE_COPY.ur.hero.h1, /[؀-ۿ]/);
    assert.doesNotMatch(SITE_COPY.rur.hero.h1, /[؀-ۿ]/);
    assert.equal(SITE_COPY.rur.faqs.length, SITE_COPY.ur.faqs.length);
  });

  it("maps paths between locales", () => {
    assert.equal(localizePath("/", "rur"), "/roman-urdu");
    assert.equal(localizePath("/courses/ai-productivity", "ur"), "/ur/courses/ai-productivity");
    assert.deepEqual(parseLocalePath("/ur/course-fees"), { locale: "ur", basePath: "/course-fees" });
    assert.deepEqual(parseLocalePath("/roman-urdu"), { locale: "rur", basePath: "/" });
    assert.deepEqual(parseLocalePath("/courses"), { locale: "en", basePath: "/courses" });
  });

  it("emits hreflang for all three languages plus x-default", () => {
    assert.deepEqual(languageAlternates("/courses"), {
      "en-PK": "https://pakish.org/courses",
      "ur-Latn-PK": "https://pakish.org/roman-urdu/courses",
      "ur-PK": "https://pakish.org/ur/courses",
      "x-default": "https://pakish.org/courses",
    });
    assert.equal(languageAlternates("/")["en-PK"], "https://pakish.org");
  });
});
