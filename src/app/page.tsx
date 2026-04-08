import Link from "next/link";
import Image from "next/image";
import { Phone, CheckCircle2 } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/constants";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    areaServed: ["Gordonsville VA", "Charlottesville VA", "Palmyra VA", "Louisa VA", "Orange VA"],
    openingHours: "Mo-Sa 08:00-18:00",
    makesOffer: SITE.services.map((s) => ({ "@type": "Offer", name: s })),
  };

  const services = [
    { title: "Lawn Care", desc: "Mowing, edging, fertilization, and seasonal clean-ups.", img: "/images/landrstock5.png" },
    { title: "Landscaping", desc: "Design, planting, mulching, and bed installation.", img: "/images/landrstock3.png" },
    { title: "Hardscaping", desc: "Patios, walkways, and decks with flagstone and pavers.", img: "/images/landrstock4.png" },
    { title: "Tree Trimming & Removal", desc: "Safe tree work, pruning, and emergency removals.", img: "/images/landrstock9.jpg" },
    { title: "Fence Construction", desc: "Wood, vinyl, and chain link fencing installed right.", img: "/images/lanr7stock.jpg" },
    { title: "Stump Removal", desc: "Grinding and full stump removal — gone for good.", img: "/images/landrstock6.png" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/lrstock.png"
            alt="Beautifully landscaped backyard"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-green-950/85 via-green-900/75 to-green-800/70" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-semibold uppercase tracking-wider text-sm">Gordonsville, VA · Central Virginia</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
              Landscaping, Tree Service &amp; Hardscaping You Can Count On
            </h1>
            <p className="mt-5 text-lg text-green-50 max-w-xl">
              L &amp; R Company is a family-run landscaping and tree service team serving homeowners and businesses across central Virginia. From lawn care to retaining walls, we handle the whole property.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/schedule-a-service" className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg">
                Get a Free Estimate
              </Link>
              <a href={SITE.phoneHref} className="flex items-center gap-2 border border-white/40 hover:bg-white/10 px-6 py-3 rounded-lg">
                <Phone size={18} /> {SITE.phone}
              </a>
            </div>
          </div>
          <div className="bg-white text-gray-900 rounded-2xl shadow-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold">Request a Free Estimate</h2>
            <p className="text-sm text-gray-600 mt-1">Tell us about your project — we&apos;ll reply fast.</p>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Everything Your Property Needs</h2>
          <p className="mt-3 text-gray-600">One call, one crew. We keep your property looking its best all year.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="group rounded-xl overflow-hidden border border-gray-200 hover:border-primary hover:shadow-lg transition">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Local. Experienced. Honest.</h2>
            <p className="mt-4 text-gray-700">
              We&apos;ve been serving Gordonsville and central Virginia for years. Our crews show up on time, give you a fair quote, and leave your property better than we found it.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Free estimates, honest pricing",
                "Fully insured, experienced crews",
                "One team for landscape, hardscape, and trees",
                "Serving Gordonsville, Charlottesville & surrounding towns",
              ].map((x) => (
                <li key={x} className="flex gap-2 text-gray-800">
                  <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
            <Image src="/images/landrstock8.jpg" alt="Custom landscape water feature" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Storm damage / emergency */}
      <section className="relative text-white py-20">
        <div className="absolute inset-0">
          <Image src="/images/treedown2small.jpg" alt="Emergency tree removal" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Storm Damage? We Respond Fast.</h2>
          <p className="mt-3 text-white/90 max-w-2xl mx-auto">
            Trees down on your property? Call us directly for emergency tree removal in Gordonsville and surrounding areas.
          </p>
          <a href={SITE.phoneHref} className="inline-flex items-center gap-2 mt-8 bg-secondary hover:bg-secondary-dark text-white font-semibold px-6 py-3 rounded-lg">
            <Phone size={18} /> {SITE.phone}
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready for Your Free Estimate?</h2>
          <p className="mt-3 text-white/90">Call us or schedule online — we&apos;ll take it from there.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={SITE.phoneHref}
              style={{ color: "#5fa02d" }}
              className="bg-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-50"
            >
              {SITE.phone}
            </a>
            <Link href="/schedule-a-service" className="border border-white hover:bg-white/10 px-6 py-3 rounded-lg">
              Schedule Online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
