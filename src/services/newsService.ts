import { getCollection } from "astro:content";

export type NewsLanguage = "en" | "km";

export const newsService = {
  async getAll(language: NewsLanguage) {
    const entries = await getCollection(
      "news",
      ({ data }) =>
        !data.draft &&
        data.language === language
    );

    return entries
      .map((entry) => ({
        ...entry,
        slug: entry.data.slug ?? entry.data.translationKey ?? entry.id.replace(/^km\//, "").replace(/\.mdx?$/, ""),
      }))
      // Keep bilingual news ordering deterministic.
      .sort((a, b) => {
        const dateOrder =
          b.data.publishedAt.getTime() -
          a.data.publishedAt.getTime();

        if (dateOrder !== 0) {
          return dateOrder;
        }

        const keyA = a.data.translationKey;
        const keyB = b.data.translationKey;

        return keyA < keyB ? -1 : keyA > keyB ? 1 : 0;
      });
  },

  async getBySlug(
    language: NewsLanguage,
    slug: string
  ) {
    const entries = await this.getAll(language);

    return entries.find(
      (entry) => entry.slug === slug
    );
  },
};