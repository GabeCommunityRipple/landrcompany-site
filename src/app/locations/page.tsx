import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Service Locations",
  description: "L & R Company serves Gordonsville, Charlottesville, and surrounding communities in central Virginia.",
  alternates: { canonical: "/locations" },
};

const locations = [
  { slug: "/newpagecca054cb", name: "Gordonsville, VA" },
  { slug: "/newpage", name: "Charlottesville, VA" },
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold">Service Locations</h1>
      <p className="mt-3 text-gray-700">We serve Gordonsville and the surrounding central Virginia area.</p>
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        {locations.map((l) => (
          <Link key={l.slug} href={l.slug} className="block border border-gray-200 rounded-xl p-6 hover:border-primary hover:shadow-md transition">
            <h2 className="text-xl font-semibold">{l.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
