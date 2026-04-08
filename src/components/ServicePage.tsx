import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/constants";

export default function ServicePage({
  title, intro, bullets, defaultService, heroImage,
}: {
  title: string;
  intro: string;
  bullets: string[];
  defaultService?: string;
  heroImage?: string;
}) {
  return (
    <>
      {heroImage && (
        <div className="relative h-64 md:h-80">
          <Image src={heroImage} alt={title} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-6xl mx-auto px-4 pb-8 w-full">
              <h1 className="text-white text-4xl md:text-5xl font-bold drop-shadow">{title}</h1>
            </div>
          </div>
        </div>
      )}
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          {!heroImage && <h1 className="text-4xl font-bold">{title}</h1>}
          <p className={`${heroImage ? "" : "mt-4"} text-lg text-gray-700`}>{intro}</p>
          <ul className="mt-6 space-y-2 text-gray-800 list-disc pl-5">
            {bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className="mt-10 bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h3 className="font-semibold text-lg">Serving Central Virginia</h3>
            <p className="text-gray-700 mt-2">
              {SITE.name} works throughout Gordonsville, Charlottesville, Palmyra, Orange, Louisa, and surrounding communities.
            </p>
            <Link href="/schedule-a-service" className="inline-block mt-4 bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-lg">
              Get a Free Estimate
            </Link>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm h-fit sticky top-24">
          <h2 className="font-bold text-lg">Request a Quote</h2>
          <div className="mt-4">
            <ContactForm defaultService={defaultService} />
          </div>
        </div>
      </div>
    </>
  );
}
