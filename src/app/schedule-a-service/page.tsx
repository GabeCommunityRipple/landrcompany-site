import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Schedule a Service",
  description: `Schedule landscaping, tree service, or hardscaping with ${SITE.name} in Gordonsville, VA.`,
  alternates: { canonical: "/schedule-a-service" },
};

export default function SchedulePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold">Schedule a Service</h1>
      <p className="mt-3 text-gray-700">
        Tell us about your property and what you need done. We&apos;ll reach out to book a free on-site estimate.
      </p>
      <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <ContactForm />
      </div>
    </div>
  );
}
