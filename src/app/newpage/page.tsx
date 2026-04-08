import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Charlottesville, VA",
  description: "Landscaping, tree service, and hardscaping in Charlottesville, VA by L & R Company.",
  alternates: { canonical: "/newpage" },
};

export default function Page() {
  return (
    <ServicePage
      heroImage="/images/landrstock8.jpg"
      title="Charlottesville, VA"
      intro="L & R Company serves Charlottesville and the surrounding area with professional landscaping, tree service, and hardscaping."
      bullets={[
        "Landscape design and installation",
        "Lawn care and seasonal cleanups",
        "Tree trimming and removal",
        "Patios, walkways, retaining walls",
        "Fence construction",
      ]}
    />
  );
}
