import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Services",
  description: "All services offered by L & R Company: landscaping, hardscaping, tree service, fencing, retaining walls, and more.",
  alternates: { canonical: "/our-services31a031a8" },
};

const services = [
  { slug: "/landscaping-services", name: "Landscaping", desc: "Design, planting, mulching, and seasonal installs.", img: "/images/landrstock3.png" },
  { slug: "/schedule-a-service", name: "Lawn Care", desc: "Mowing, edging, fertilization, and clean-ups.", img: "/images/landrstock5.png" },
  { slug: "/schedule-a-service", name: "Hardscaping", desc: "Patios, walkways, decks, flagstone and pavers.", img: "/images/landrstock4.png" },
  { slug: "/schedule-a-service", name: "Tree Trimming & Removal", desc: "Pruning, removals, and emergency work.", img: "/images/landrstock9.jpg" },
  { slug: "/schedule-a-service", name: "Fence Construction", desc: "Wood, vinyl, and chain link fences.", img: "/images/lanr7stock.jpg" },
  { slug: "/schedule-a-service", name: "Stump Removal", desc: "Grinding and full stump removal.", img: "/images/landrstock6.png" },
  { slug: "/schedule-a-service", name: "Storm Damage", desc: "Emergency response for downed trees.", img: "/images/treedown1small.jpg" },
];

export default function Page() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold">Our Services</h1>
      <p className="mt-3 text-gray-700 max-w-2xl">
        {SITE.name} handles everything your property needs — one crew, one call.
      </p>
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <Link
            key={s.name}
            href={s.slug}
            className="group block rounded-xl overflow-hidden border border-gray-200 hover:border-primary hover:shadow-lg transition"
          >
            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
              <Image src={s.img} alt={s.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h2 className="text-lg font-semibold">{s.name}</h2>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
