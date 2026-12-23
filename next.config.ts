import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [
      390, 430, 640, 750, 828, 1080, 1200, 1320, 1440, 1920, 2048, 3840,
    ],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
    optimizeCss: false,
  },
  async redirects() {
    // Old URLs previously published as canonicals; none of them had a page.
    return [
      { source: "/blog", destination: "/articles", permanent: true },
      { source: "/case-studies", destination: "/case-study", permanent: true },
      {
        source: "/services/enterprise-ai-ecosystem",
        destination: "/services/enterprise-ai-page",
        permanent: true,
      },
      {
        source: "/services/support-triage",
        destination: "/services/support-triage-ticketing",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Ensure Accept is always part of Vary for content negotiation caches.
    // Next may also set RSC vary tokens; CDNs typically merge Vary values.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Vary", value: "Accept, Accept-Encoding" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
