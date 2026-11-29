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

import { HELP_COPY, REFUND_COPY, TERMS_COPY, WE_COPY } from "./pages";
import { WORKSHOP_COPY } from "./workshops";
import { ADMISSION_FORM_COPY } from "./form";
import { getLocalizedNav } from "./nav";

describe("i18n phase C2", () => {
  it("translates workshops, women's empowerment, help and policy summaries", () => {
    for (const locale of ["rur", "ur"] as const) {
      assert.ok(WORKSHOP_COPY[locale].form.options["Regular user"]);
      assert.equal(Object.keys(WORKSHOP_COPY[locale].sessions).length, 3);
      assert.equal(WE_COPY[locale].activities.length, 4);
      assert.ok(HELP_COPY[locale].sections.length >= 6);
      assert.match(TERMS_COPY[locale].bindingNote, /2026-11-29/);
      assert.match(REFUND_COPY[locale].bindingNote, /2026-11-29/);
      assert.ok(ADMISSION_FORM_COPY[locale].formats["group-online"]);
    }
  });

  it("builds localized navigation that stays inside the chosen language", () => {
    const nav = getLocalizedNav("ur");
    assert.ok(nav.courses.every((link) => link.href.startsWith("/ur/courses/")));
    assert.ok(nav.training.some((link) => link.href.startsWith("/ur/admission?training=group-online")));
    assert.equal(getLocalizedNav("en").allCourses.href, "/courses");
  });
});
