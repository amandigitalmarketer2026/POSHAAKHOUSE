import { MessageCircle, Phone } from 'lucide-react';
import {
  PLACEHOLDER_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/catalog';
import { FilterCategory, PageRoute } from '../types';
import { buildWhatsAppGeneralUrl } from '../utils/storeLogic';
import { PolicyType } from './PolicyModal';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectShopCategory: (category: FilterCategory) => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

const FOOTER_CATEGORIES: FilterCategory[] = [
  'Shirts',
  'T-Shirts',
  'Trousers',
  'Jeans',
  'Jackets',
  'Casual Wear',
  'Formal Wear',
];

export function Footer({ onNavigate, onSelectShopCategory, onOpenPolicy }: FooterProps) {
  const whatsappUrl = buildWhatsAppGeneralUrl();

  return (
    <footer className="bg-[#121210] text-[#F6F3EC] border-t border-[#F6F3EC]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-display text-2xl font-semibold tracking-[0.16em] text-white"
            >
              POSHAAKHOUSE
            </a>
            <p className="text-sm text-[#D6D0C4] leading-relaxed max-w-xs">
              Modern luxury men’s fashion crafted in breathable natural fabrics and timeless silhouettes for the contemporary Indian wardrobe.
            </p>
            <p className="text-xs text-[#A39D93]">poshaakhouse.in · India</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A39D93] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { route: 'home', label: 'Home' },
                  { route: 'shop', label: 'Shop Collection' },
                  { route: 'about', label: 'About Us' },
                  { route: 'contact', label: 'Contact Us' },
                  { route: 'faq', label: 'FAQ & Support' },
                ] as { route: PageRoute; label: string }[]
              ).map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route === 'home' ? '/' : `/${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-[#E6E0D4] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Shop Categories */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A39D93] mb-4">
              Shop Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectShopCategory(category)}
                    className="text-[#E6E0D4] hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & WhatsApp Support */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A39D93]">
              Contact & Support
            </h3>
            <div className="space-y-2.5 text-sm text-[#E6E0D4]">
              <a
                href="tel:+919667982217"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#A39D93]" aria-hidden="true" />
                <span className="tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
              <p className="text-xs text-[#A39D93]">
                Email (Placeholder): {PLACEHOLDER_EMAIL}
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F6F3EC] text-[#121210] text-xs font-medium tracking-wide hover:bg-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp Support</span>
            </a>

            <div className="pt-2 flex items-center gap-4 text-xs text-[#D6D0C4]">
              <button
                type="button"
                onClick={() => onOpenPolicy('instagram')}
                className="underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Instagram (Placeholder)
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('facebook')}
                className="underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Facebook (Placeholder)
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-8 border-t border-[#F6F3EC]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A39D93]">
          <p>Copyright © 2026 POSHAAKHOUSE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
