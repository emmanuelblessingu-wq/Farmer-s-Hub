import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Applied agricultural research translated into clear steps — audio, video, and text.",
};

export default function ResearchPage() {
  return (
    <PlaceholderPage
      title="Applied research"
      description="Protocols for varietal renewal, black pod control, fermentation for premium pricing, and export readiness — in English, Yoruba, Pidgin, and Hausa."
      comingSoonDetail="Editors are pairing CRIN extension guidance with peer-reviewed sources. Each article will cite lineage so agronomists can trust what they share with farmers."
    />
  );
}
