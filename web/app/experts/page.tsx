import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Experts",
  description:
    "Book verified agronomists and specialists by chat, voice, or video.",
};

export default function ExpertsPage() {
  return (
    <PlaceholderPage
      title="Expert advisory"
      description="Send a pod photo, book a voice session, or schedule a video consult. Credentials and farmer ratings stay visible before you pay."
      comingSoonDetail="Consult pricing and session timers will mirror the design spec: you always see cost accruing and can end a session with one large, confirmed control."
    />
  );
}
