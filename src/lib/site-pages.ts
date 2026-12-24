import { articlesDataset } from "@/features/articles/articles-data";
import { CASE_STUDIES } from "@/features/case-study/case-studies-data";
import { ROUTES } from "./constants";

/** Public HTML URLs that should appear in sitemap.xml for Google indexing. */
export const INDEXABLE_PATHS: readonly string[] = [
  ROUTES.home,
  ROUTES.about,
  ROUTES.services,
  "/services/ai-workflow-automation",
  "/services/support-triage-ticketing",
  "/services/ai-document-processing",
  "/services/ai-voice-agent",
  "/services/enterprise-ai-page",
  "/our-products/dhvanee",
  "/our-products/heeraone",
  "/industries/banking",
  "/industries/insurance",
  "/industries/healthcare",
  "/industries/government",
  "/industries/enterprise",
  "/industries/industrial",
  "/industries/real-estate",
  ROUTES.caseStudy,
  "/articles",
  ROUTES.contact,
  ROUTES.privacy,
];

export interface SitemapEntry {
  path: string;
  /** Only set when a real date is known; a fake "today" makes Google ignore it. */
  lastModified?: Date;
}

/** Every indexable URL, including individual articles and case studies. */
export function getSitemapEntries(): SitemapEntry[] {
  return [
    ...INDEXABLE_PATHS.map((path) => ({ path })),
    ...CASE_STUDIES.map(({ id }) => ({ path: `${ROUTES.caseStudy}?id=${id}` })),
    ...Object.values(articlesDataset).map(({ id, date }) => ({
      path: `/articles?id=${id}`,
      lastModified: new Date(`${date} UTC`),
    })),
  ];
}
