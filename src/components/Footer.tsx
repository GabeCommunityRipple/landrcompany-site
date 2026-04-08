import Link from "next/link";
import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg">{SITE.name}</h3>
          <p className="text-sm mt-2">{SITE.tagline}</p>
          <p className="text-sm mt-4">
            {SITE.address.street}<br />
            {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
          </p>
          <p className="text-sm mt-2">
            <a href={SITE.phoneHref} className="hover:text-primary">{SITE.phone}</a>
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Services</h4>
          <ul className="space-y-1 text-sm">
            {SITE.services.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/our-services31a031a8" className="hover:text-primary">Services</Link></li>
            <li><Link href="/landscaping-services" className="hover:text-primary">Landscaping</Link></li>
            <li><Link href="/locations" className="hover:text-primary">Locations</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link href="/schedule-a-service" className="hover:text-primary">Free Estimate</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500 space-y-1">
        <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
        <div>
          Built by{" "}
          <a
            href="https://fulldeckagency.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Full Deck Agency
          </a>
          . Is your company working with a full deck?
        </div>
      </div>
    </footer>
  );
}
