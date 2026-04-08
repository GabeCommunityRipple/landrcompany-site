import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/Logo-new.png" alt={SITE.name} width={180} height={48} priority />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-800">
          <Link href="/" className="hover:text-primary">Home</Link>
          <Link href="/our-services31a031a8" className="hover:text-primary">Services</Link>
          <Link href="/locations" className="hover:text-primary">Locations</Link>
          <Link href="/contact" className="hover:text-primary">Contact</Link>
          <Link href="/schedule-a-service" className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg">
            Free Estimate
          </Link>
        </nav>
        <a href={SITE.phoneHref} className="md:hidden flex items-center gap-1 text-primary font-semibold">
          <Phone size={18} /> Call
        </a>
      </div>
    </header>
  );
}
