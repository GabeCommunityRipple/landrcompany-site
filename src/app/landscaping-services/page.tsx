import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Landscaping Services",
  description: "Professional landscaping services in Gordonsville, VA — design, planting, mulching, and bed installation.",
  alternates: { canonical: "/landscaping-services" },
};

export default function Page() {
  return (
    <ServicePage
      defaultService="Landscaping"
      heroImage="/images/landrstock3.png"
      title="Landscaping Services"
      intro="Full-service landscaping in Gordonsville and central Virginia — from bed design and planting to mulch, seasonal color, and maintenance."
      bullets={[
        "Landscape design and installation",
        "Planting: trees, shrubs, perennials",
        "Mulch and pine straw installation",
        "Bed edging and cleanup",
        "Seasonal color and annual beds",
      ]}
    />
  );
}
