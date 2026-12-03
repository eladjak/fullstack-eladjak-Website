import { describe, expect, it } from "vitest";
import { allGuides, guideBySlug } from "@/data/agent-guides";
import { allGuidesEn, guideBySlugEn } from "@/data/agent-guides/en";
import { generateStaticParams as hebrewParams, generateMetadata as hebrewMetadata } from "@/app/guide/[slug]/layout";
import { generateStaticParams as englishParams, generateMetadata as englishMetadata } from "@/app/en/guide/[slug]/layout";
import sitemap from "@/app/sitemap";
import { toggleLocaleInPath } from "@/lib/locale-path";

const slugs = ["codex", "grok-bot", "antigravity"];

describe("new bilingual guide routes", () => {
  it.each(slugs)("registers %s once in each catalog and as a static route", (slug) => {
    expect(allGuides.filter((guide) => guide.slug === slug)).toHaveLength(1);
    expect(allGuidesEn.filter((guide) => guide.slug === slug)).toHaveLength(1);
    expect(guideBySlug.get(slug)?.slug).toBe(slug);
    expect(guideBySlugEn.get(slug)?.slug).toBe(slug);
    expect(hebrewParams()).toContainEqual({ slug });
    expect(englishParams()).toContainEqual({ slug });
    expect(toggleLocaleInPath(`/guide/${slug}`, "en")).toBe(`/en/guide/${slug}`);
    expect(toggleLocaleInPath(`/en/guide/${slug}`, "he")).toBe(`/guide/${slug}`);
  });

  it("includes each guide in both language sitemaps", async () => {
    const urls = (await sitemap()).map((entry) => entry.url);
    for (const slug of slugs) {
      expect(urls).toContain(`https://fullstack-eladjak.co.il/guide/${slug}`);
      expect(urls).toContain(`https://fullstack-eladjak.co.il/en/guide/${slug}`);
    }
  });

  it.each(slugs)("provides matching canonical and language metadata for %s", async (slug) => {
    const params = Promise.resolve({ slug });
    const he = await hebrewMetadata({ params });
    const en = await englishMetadata({ params });
    expect(he.alternates?.canonical).toBe(`https://fullstack-eladjak.co.il/guide/${slug}`);
    expect(en.alternates?.canonical).toBe(`https://fullstack-eladjak.co.il/en/guide/${slug}`);
    expect(he.alternates?.languages?.["en-US"]).toBe(`https://fullstack-eladjak.co.il/en/guide/${slug}`);
    expect(en.alternates?.languages?.["he-IL"]).toBe(`https://fullstack-eladjak.co.il/guide/${slug}`);
  });
});
