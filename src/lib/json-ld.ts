import type { ArticleData } from "@/features/articles/articles-data";
import { asset } from "./cdn";
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_URL,
  CONTACT_INFO,
  SOCIAL_LINKS,
} from "./constants";
import { SITE_FAQS } from "./faqs";

const absoluteAsset = (path: string) => new URL(asset(path), APP_URL).href;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: CONTACT_INFO.streetAddress,
  addressLocality: CONTACT_INFO.addressLocality,
  addressRegion: CONTACT_INFO.addressRegion,
  postalCode: CONTACT_INFO.postalCode,
  addressCountry: CONTACT_INFO.addressCountry,
};

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: APP_NAME,
    legalName: "Aarjav Infotech",
    url: APP_URL,
    description: APP_DESCRIPTION,
    logo: absoluteAsset("/images/logo.png"),
    image: absoluteAsset("/images/fallback-og.png"),
    email: CONTACT_INFO.email,
    telephone: CONTACT_INFO.phone,
    ...(SOCIAL_LINKS.linkedin || SOCIAL_LINKS.twitter
      ? {
          sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.twitter].filter(Boolean),
        }
      : {}),
    address: postalAddress,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.phone,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.phone,
      },
    ],
    knowsAbout: [
      "Enterprise AI agents",
      "AI workflow automation",
      "Document processing",
      "Voice AI",
      "Support triage",
    ],
  };
}

export function getWebSiteJsonLd() {
  // Do not add SearchAction / potentialAction. Google crawls the template
  // URL `/?q={search_term_string}` as a real page when sitelinks search is set.
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: APP_NAME,
    url: APP_URL,
    description: APP_DESCRIPTION,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: APP_NAME,
      url: APP_URL,
    },
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SITE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleJsonLd(article: ArticleData) {
  const publisher = {
    "@type": "Organization",
    name: APP_NAME,
    url: APP_URL,
    logo: absoluteAsset("/images/logo.png"),
  };

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: absoluteAsset("/images/blog-and-insight.png"),
    datePublished: new Date(`${article.date} UTC`).toISOString().slice(0, 10),
    author: publisher,
    publisher,
    mainEntityOfPage: `${APP_URL}/articles?id=${article.id}`,
  };
}
