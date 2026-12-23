import ComingSoonPage from "@/features/coming-soon/coming-soon-section"; // Adjust import path
import { createMetadata } from "@/lib/metadata";

// Placeholder page: kept out of search results until there is real content.
export const metadata = createMetadata({
  title: "Coming Soon",
  description: "More powerful AI solutions are on the way. Stay tuned!",
  path: "/coming-soon",
  noIndex: true,
});

export default function Page() {
  return <ComingSoonPage />;
}
