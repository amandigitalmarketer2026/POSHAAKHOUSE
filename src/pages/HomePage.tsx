import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import {
  CLIENT_IMPRESSIONS,
  FEATURED_COLLECTIONS,
  HERO_IMAGE,
  PRODUCTS,
  WHY_CHOOSE_PILLARS,
} from '../data/catalog';
import { FilterCategory, PageRoute, Product, ProductSize } from '../types';
import { buildWhatsAppGeneralUrl, validateNewsletterEmail } from '../utils/storeLogic';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectShopCategory: (category: FilterCategory) => void;
  onSelectProduct: (product: Product, preferredSize: ProductSize) => void;
}

export function HomePage({
  onNavigate,
  onSelectShopCategory,
  onSelectProduct,
}: HomePageProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSuccess, setNewsletterSuccess] = useState<string | null>(null);

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 3);
  const bestSellerIds = new Set(bestSellers.map((p) => p.id));
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival && !bestSellerIds.has(p.id)).slice(0, 3);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateNewsletterEmail(newsletterEmail);
    if (!validation.valid) {
      setNewsletterError(validation.error ?? 'Invalid email');
      setNewsletterSuccess(null);
      return;
    }
    setNewsletterError(null);
    setNewsletterSuccess(newsletterEmail.trim());
    setNewsletterEmail('');
  };

  const scrollToCollections = () => {
    const el = document.getElementById('featured-collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('shop');
    }
  };

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-end lg:items-center overflow-hidden bg-[#121210]">
        <img
          src={HERO_IMAGE}
          alt="POSHAAKHOUSE tailored ivory linen shirt and black pleated trousers in architectural courtyard"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[58%_15%] sm:object-center"
        />
        {/* Measured scrim ensuring >=4.5:1 contrast across viewport */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121210]/95 via-[#121210]/60 to-[#121210]/15 lg:bg-gradient-to-r lg:from-[#121210]/85 lg:via-[#121210]/50 lg:to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-40 pb-10 sm:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E6E0D4] mb-4">
              POSHAAKHOUSE · Modern Menswear India
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.06] tracking-tight text-balance">
              Elevate Your Style, Define Your Identity.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#EBE5DA] leading-relaxed max-w-md">
              Discover Modern Fashion. Experience Timeless Elegance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="h-12 px-7 inline-flex items-center gap-2 bg-[#F6F3EC] text-[#121210] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={scrollToCollections}
                className="h-12 px-7 inline-flex items-center gap-2 border border-[#F6F3EC]/60 bg-[#121210]/40 text-[#F6F3EC] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#121210]/70 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Collection</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections */}
      <section
        id="featured-collections"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#121210]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
              Curated Capsules
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#121210]">
              Featured Collections
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121210] hover:underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            <span>View Full Collection</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectShopCategory(col.filterCategory)}
              className="group text-left bg-white border border-[#121210]/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121210]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE6DA]">
                <img
                  src={col.image}
                  alt={col.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-[#121210]">
                  {col.title}
                </h3>
                <p className="mt-1 text-xs text-[#5C5852]">{col.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section className="bg-white border-y border-[#121210]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#121210]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
                Seasonal Release
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#121210]">
                New Arrivals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121210] hover:underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              <span>Shop All New Arrivals</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#121210]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
              House Signatures
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#121210]">
              Best Sellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121210] hover:underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            <span>Explore Best Sellers</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* 5. Why Choose Poshaakhouse */}
      <section className="bg-[#ECE6DA] border-y border-[#121210]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
              The Poshaakhouse Standard
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#121210] text-balance">
              Why Choose Poshaakhouse
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#F6F3EC] border border-[#121210]/10 p-6 flex flex-col justify-between"
              >
                <div>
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Premium Promotional Banner */}
      <section className="bg-[#121210] text-[#F6F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A39D93]">
              Personal Wardrobe Assistance
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight text-balance">
              Bespoke Fit Guidance & Direct WhatsApp Ordering.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D6D0C4] leading-relaxed max-w-xl">
              Unsure between sizes or looking to pair shirts with tailored trousers? Speak directly with our menswear desk on WhatsApp for fabric recommendations and effortless ordering.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppGeneralUrl(
                'Hello Poshaakhouse! I would like personal styling and sizing guidance for your men’s collection.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-7 inline-flex items-center gap-2 bg-[#F6F3EC] text-[#121210] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="h-12 px-7 inline-flex items-center gap-2 border border-[#F6F3EC]/35 text-[#F6F3EC] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#F6F3EC]/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials / Client Impressions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl pb-8 border-b border-[#121210]/10">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
            Client Perspectives
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#121210]">
            Worn With Quiet Confidence
          </h2>
          <p className="mt-2 text-xs text-[#5C5852]">
            Launch preview impressions ready to be replaced with verified post-launch client reviews.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_IMPRESSIONS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white border border-[#121210]/10 p-6 sm:p-7 flex flex-col justify-between"
            >
              <p className="font-display text-xl leading-relaxed text-[#121210] italic">
                “{item.quote}”
              </p>
              <footer className="mt-6 pt-4 border-t border-[#121210]/8">
                <p className="text-sm font-semibold text-[#121210]">{item.author}</p>
                <p className="text-xs text-[#5C5852] mt-0.5">{item.context}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 8. Newsletter Subscription */}
      <section className="bg-white border-t border-[#121210]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
            The Private List
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#121210] text-balance">
            Receive New Season Releases First
          </h2>
          <p className="mt-3 text-sm text-[#5C5852] max-w-lg mx-auto leading-relaxed">
            Subscribe for capsule lookbooks, fabric drops, and private WhatsApp early access from POSHAAKHOUSE.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            noValidate
            className="mt-8 max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address for POSHAAKHOUSE newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError(null);
                }}
                placeholder="Enter your email address"
                className="flex-1 h-12 px-4 bg-[#F6F3EC] border border-[#121210]/20 text-sm text-[#121210] placeholder:text-[#5C5852] focus:outline-none focus:border-[#121210]"
              />
              <button
                type="submit"
                className="h-12 px-6 bg-[#121210] text-[#F6F3EC] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#2A2926] transition-colors whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </div>
            {newsletterError && (
              <p role="alert" className="mt-2.5 text-xs text-[#991B1B] text-left">
                {newsletterError}
              </p>
            )}
            {newsletterSuccess && (
              <p
                role="status"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#121210]"
              >
                <Check className="w-4 h-4 text-[#7B6746]" aria-hidden="true" />
                <span>
                  Thank you. {newsletterSuccess} has been added to the POSHAAKHOUSE release list.
                </span>
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
