import type { Metadata } from "next";

import HeeraOneContent from "@/features/our-products/heeraone/heeraone-content";
import { asset } from "@/lib/cdn";
import { createMetadata } from "@/lib/metadata";

const shareImage = {
  url: asset("/images/fallback-og.png"),
  width: 1200,
  height: 630,
  alt: "HeeraOne - Aarjav Infotech",
};

const base = createMetadata({
  title: "HeeraOne: ERP for Diamond Businesses",
  description:
    "HeeraOne is an ERP platform for diamond businesses that connects purchase, manufacturing, inventory, and sales, and tracks every stone to retail.",
  path: "/our-products/heeraone",
});

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [shareImage] },
  twitter: { ...base.twitter, images: [shareImage] },
};

export default function HeeraOnePage() {
  return (
    <main className="min-h-screen w-full bg-white">
      <HeeraOneContent />
    </main>
  );
}
