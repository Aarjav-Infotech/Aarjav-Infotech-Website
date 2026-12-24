import type { Metadata } from "next";

import HeeraOneContent from "@/features/our-products/heeraone/heeraone-content";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "HeeraOne: ERP for Diamond Businesses",
  description:
    "HeeraOne is an ERP platform for diamond businesses that connects purchase, manufacturing, inventory, and sales, and tracks every stone to retail.",
  path: "/our-products/heeraone",
});

export default function HeeraOnePage() {
  return (
    <main className="min-h-screen w-full bg-white">
      <HeeraOneContent />
    </main>
  );
}
