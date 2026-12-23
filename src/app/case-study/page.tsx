import type { Metadata } from "next";

import CaseStudyFeature from "@/features/case-study/case-study-content";
import { getCaseStudy } from "@/features/case-study/case-studies-data";
import { createMetadata } from "@/lib/metadata";
import { asset } from "@/lib/cdn";

interface CaseStudyPageProps {
  searchParams: Promise<{ id?: string }>;
}

// Reading searchParams here renders the page per request, so the selected case
// study is part of the server HTML instead of a loading placeholder.
export async function generateMetadata({
  searchParams,
}: CaseStudyPageProps): Promise<Metadata> {
  const { id } = await searchParams;
  const study = getCaseStudy(id);

  const base = createMetadata(
    study
      ? {
          title: `${study.title} Case Study`,
          description: study.metaDescription ?? study.description,
          path: `/case-study?id=${study.id}`,
        }
      : {
          title: "Case Studies",
          description:
            "Discover how we help enterprises transform workflows and implement scalable AI solutions successfully.",
          path: "/case-study",
        },
  );

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [
        {
          url: asset("/images/case-study.png"),
          width: 1200,
          height: 630,
          alt: `${study ? `${study.title} Case Study` : "Case Studies"} - Aarjav Infotech`,
        },
      ],
    },
  };
}

export default function CaseStudyPage() {
  return (
    <main id="main-content">
      <CaseStudyFeature />
    </main>
  );
}
