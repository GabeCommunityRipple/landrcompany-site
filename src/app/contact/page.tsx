import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/constants";
import { Phone, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE.name} for landscaping, tree service, and hardscaping in Gordonsville, VA.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="text-4xl font-bold">Contact {SITE.name}</h1>
        <p className="mt-4 text-gray-700">
          Call, email, or fill out the form — we&apos;ll get back to you quickly with a free estimate.
        </p>
        <ul className="mt-8 space-y-4 text-gray-800">
          <li className="flex gap-3"><Phone className="text-primary" /> <a href={SITE.phoneHref}>{SITE.phone}</a></li>
          <li className="flex gap-3"><Mail className="text-primary" /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li className="flex gap-3"><MapPin className="text-primary" /> {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}</li>
        </ul>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <ContactForm />
      </div>
    </div>
  );
}
