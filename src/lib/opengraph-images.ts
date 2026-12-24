import { asset } from "./cdn";
import { APP_NAME } from "./constants";

const DEFAULT_OG_IMAGE = "/images/fallback-og.png";

/** Public route → share image. Every file listed here must exist on the CDN. */
export const OG_IMAGES_BY_PATH: Readonly<Record<string, string>> = {
  "/about": "/images/about-us.png",
  "/articles": "/images/blog-and-insight.png",
  "/case-study": "/images/case-study.png",
  "/contact": "/images/contact-us.png",
  "/services/ai-workflow-automation": "/images/ai-workflow-automation.png",
  "/services/support-triage-ticketing":
    "/images/support-triage-and-ticketing.png",
  "/services/ai-document-processing": "/images/ai-document-processing.png",
  "/services/ai-voice-agent": "/images/ai-voice-agent-deployment.png",
  "/services/enterprise-ai-page": "/images/enterprise-ai-ecosystem.png",
};

export function getOpenGraphImageForPath(path = "/") {
  const pathname = path.split("?")[0] || "/";

  return {
    url: asset(OG_IMAGES_BY_PATH[pathname] ?? DEFAULT_OG_IMAGE),
    width: 1200,
    height: 630,
    alt: `${APP_NAME} — enterprise AI automation`,
  };
}
