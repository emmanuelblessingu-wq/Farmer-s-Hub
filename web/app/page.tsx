import type { Metadata } from "next";
import { LandingView } from "@/components/landing-view";

export const metadata: Metadata = {
  title: "Farmers Hub — market access for producers",
  description:
    "Real-time prices, verified buyers, weather, research, policy insights, and expert advice — one platform for smallholders.",
};

export default function Home() {
  return <LandingView />;
}
