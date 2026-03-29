import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Market prices",
  description:
    "Live cocoa and commodity prices with verified sources and timestamps.",
};

export default function PricesPage() {
  return (
    <PlaceholderPage
      title="Market prices"
      description="Compare farm-gate, wholesale, and export benchmarks in naira with full provenance on every row."
      comingSoonDetail="We are wiring connections to licensed exchanges and verified buyer panels. Pilot farmers will see alerts when spreads move before the LBA offers a quote."
    />
  );
}
