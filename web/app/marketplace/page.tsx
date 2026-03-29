import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Marketplace",
  description:
    "List produce, compare buyer bids, and close sales with transparent fees.",
};

export default function MarketplacePage() {
  return (
    <PlaceholderPage
      title="Marketplace"
      description="Create a listing, receive competing bids, and settle with disclosed fees and escrow safeguards."
      comingSoonDetail="Logistics, quality grading, and payment partners are onboarding for the first Nigerian cocoa corridors. Sellers will get SMS and USSD fallbacks for listing status."
    />
  );
}
