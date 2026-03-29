import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Policy & economy",
  description:
    "Macro and regulatory updates that affect how and where you can sell.",
};

export default function InsightsPage() {
  return (
    <PlaceholderPage
      title="Policy & economy"
      description="Short explainers on rules like EUDR geolocation, export documentation, and currency moves that change farm-gate bargaining power."
      comingSoonDetail="Each update will link to authoritative bulletins and note effective dates so cooperatives can plan documentation before buyers ask."
    />
  );
}
