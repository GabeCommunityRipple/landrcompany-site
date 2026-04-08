import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Gordonsville, VA",
  description: "Landscaping, tree service, and hardscaping in Gordonsville, VA by L & R Company.",
  alternates: { canonical: "/newpagecca054cb" },
};

export default function Page() {
  return (
    <ServicePage
      heroImage="/images/lrstock.png"
      title="Gordonsville, VA"
      intro="L & R Company is based right here in Gordonsville. We serve residential and commercial properties throughout the area with landscaping, tree service, and hardscaping."
      bullets={[
        "Weekly and bi-weekly lawn care",
        "Landscape design and installation",
        "Tree trimming, removal, and stump grinding",
        "Hardscape patios, walkways, and walls",
        "Fence construction",
      ]}
    />
  );
}
