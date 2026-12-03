import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_IMAGE, WHY_CHOOSE_PILLARS } from '../data/catalog';
import { PageRoute } from '../types';
import { buildWhatsAppGeneralUrl } from '../utils/storeLogic';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
              About POSHAAKHOUSE · poshaakhouse.in
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#121210] leading-[1.08] text-balance">
              Tailored Luxury for the Contemporary Indian Gentleman.
            </h1>
            <p className="mt-5 text-base text-[#5C5852] leading-relaxed">
              POSHAAKHOUSE was founded with a focused conviction: modern men deserve garments that bridge quiet international luxury with the climate, pace, and refinement of contemporary India.
            </p>
            <p className="mt-4 text-base text-[#5C5852] leading-relaxed">
              Designed for discerning men aged 18 to 40, every collection centers on disciplined neutral palettes—warm beige, crisp ivory, and deep black—allowing each shirt, tee, trouser, denim, and jacket to build an effortless modular wardrobe.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="h-12 px-7 inline-flex items-center gap-2 bg-[#121210] text-[#F6F3EC] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#2A2926] transition-colors cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppGeneralUrl(
                  'Hello Poshaakhouse! I would love to learn more about your fabrics and upcoming releases.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-7 inline-flex items-center gap-2 border border-[#121210]/25 bg-white text-[#121210] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#ECE6DA] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Speak With Concierge</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[360px] lg:min-h-[460px] bg-[#ECE6DA] border border-[#121210]/10 overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt="POSHAAKHOUSE men's linen shirt and tailored charcoal trousers lifestyle portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white border-y border-[#121210]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#7B6746]">
              Our Mission
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#121210]">
              Refined Dressing Without Friction
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C5852] leading-relaxed">
              Our mission is to craft long-lasting menswear essentials with honest natural fibers, tailored proportions, and direct personal service—making luxury clothing approachable, transparent, and effortless to order across India.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#7B6746]">
              Our Vision
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#121210]">
              An Enduring House of Modern Style
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C5852] leading-relaxed">
              We envision POSHAAKHOUSE as a trusted destination for men who prefer timeless architectural poise over fleeting micro-trends—garments that look as assured five years from today as they do on day one.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy & Craftsmanship */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="aspect-[4/3] bg-[#ECE6DA] border border-[#121210]/10 overflow-hidden">
              <img
                src="/src/assets/images/product_tailored_shirt_1796307011295.jpg"
                alt="Tailored Egyptian cotton shirt craftsmanship detail"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] bg-[#ECE6DA] border border-[#121210]/10 overflow-hidden">
              <img
                src="/src/assets/images/product_structured_jacket_1796307011480.jpg"
                alt="Structured brushed wool overshirt jacket"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
                Fashion Philosophy & Quality Commitment
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#121210]">
                Comfort Engineered Into Every Seam
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
              True luxury begins with how fabric rests on the skin after twelve hours of wear. We prioritize breathable Giza cotton, dense Supima jersey, European flax linen, and merino-tencel blends that regulate warmth while preserving crisp structure.
            </p>
            <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
              From reinforced collar interlinings and natural horn buttons to clean interior seam binding, every POSHAAKHOUSE piece is inspected for durability, drape, and day-to-night versatility.
            </p>
          </div>
        </div>
      </section>

      {/* Why Customers Choose POSHAAKHOUSE */}
      <section className="bg-[#ECE6DA] border-t border-[#121210]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#121210]">
            Why Customers Choose Poshaakhouse
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#F6F3EC] border border-[#121210]/10 p-6"
              >
                <span className="font-display text-2xl font-semibold text-[#7B6746] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#121210]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
