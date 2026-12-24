import type { Metadata } from "next";
import ArticleDetail from "@/features/articles/article-detail";
import { getArticle } from "@/features/articles/articles-data";
import ArticlesContent from "@/features/articles/articles-content";
import { JsonLd } from "@/components/common/json-ld";
import { getArticleJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/metadata";
import { asset } from "@/lib/cdn";

interface ArticlesPageProps {
  searchParams: Promise<{ id?: string }>;
}

export async function generateMetadata({
  searchParams,
}: ArticlesPageProps): Promise<Metadata> {
  const { id } = await searchParams;

  if (id) {
    const article = getArticle(Number(id));
    const base = createMetadata({
      title: article.seoTitle,
      description: article.description,
      path: `/articles?id=${article.id}`,
    });

    return {
      ...base,
      openGraph: {
        ...base.openGraph,
        images: [
          {
            url: asset("/images/blog-and-insight.png"),
            width: 1200,
            height: 630,
            alt: `${article.title} - Aarjav Infotech`,
          },
        ],
      },
    };
  }

  // Default metadata for the general blog list page
  return {
    ...createMetadata({
      title: "Blog & Insights",
      description:
        "Explore the latest insights, engineering perspectives, and updates on enterprise AI from Aarjav Infotech.",
      path: "/articles",
    }),
    openGraph: {
      title: "Blog & Insights | Aarjav Infotech",
      description:
        "Explore the latest insights, engineering perspectives, and updates on enterprise AI from Aarjav Infotech.",
      url: "/articles",
      images: [
        {
          url: asset("/images/blog-and-insight.png"),
          width: 1200,
          height: 630,
          alt: "Blog & Insights - Aarjav Infotech",
        },
      ],
    },
  };
}

export default async function ArticlesPage({
  searchParams,
}: ArticlesPageProps) {
  const { id } = await searchParams;

  if (id) {
    const article = getArticle(Number(id));
    return (
      <>
        <JsonLd data={getArticleJsonLd(article)} />
        <ArticleDetail id={article.id} />
      </>
    );
  }

  return <ArticlesContent />;
}
