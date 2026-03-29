import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Weather",
  description:
    "Farm-level forecasts and plain-language advisories for drying, spraying, and harvest windows.",
};

export default function WeatherPage() {
  return (
    <PlaceholderPage
      title="Hyper-local weather"
      description="Satellite, NiMet feeds, and on-ground sensors turned into short advisories for your LGA and crop stage."
      comingSoonDetail="Offline caches will store the last advisory with staleness badges so a dropped 3G signal never means a blank screen."
    />
  );
}
