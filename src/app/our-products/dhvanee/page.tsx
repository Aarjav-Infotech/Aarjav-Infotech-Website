import type { Metadata } from "next";

import Dhvanee from "@/features/our-products/dhvanee/dhvanee-content";
import { asset } from "@/lib/cdn";
import { createMetadata } from "@/lib/metadata";

const shareImage = {
  url: asset("/images/fallback-og.png"),
  width: 1200,
  height: 630,
  alt: "Dhvanee - Aarjav Infotech",
};

const base = createMetadata({
  title: "Dhvanee: AI Fraud Protection Assistant",
  description:
    "Dhvanee is a secure, multilingual AI assistant that helps people identify fraud, navigate complex transactions, and escalate suspicious activity.",
  path: "/our-products/dhvanee",
});

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [shareImage] },
  twitter: { ...base.twitter, images: [shareImage] },
};

export default function AIVoiceAgentPage() {
  return <Dhvanee />;
}
