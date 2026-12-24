import type { Metadata } from "next";

import Dhvanee from "@/features/our-products/dhvanee/dhvanee-content";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Dhvanee: AI Fraud Protection Assistant",
  description:
    "Dhvanee is a secure, multilingual AI assistant that helps people identify fraud, navigate complex transactions, and escalate suspicious activity.",
  path: "/our-products/dhvanee",
});

export default function AIVoiceAgentPage() {
  return <Dhvanee />;
}
