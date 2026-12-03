import { ChevronDown, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, SIZE_GUIDE, WHATSAPP_NUMBER_DISPLAY } from '../data/catalog';
import { buildWhatsAppGeneralUrl } from '../utils/storeLogic';

export function FaqPage() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Header */}
      <div className="pb-8 border-b border-[#121210]/10">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
          Customer Support
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#121210]">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5C5852] max-w-2xl">
          Guidance on ordering via WhatsApp, tailored sizing across S to XXL, and editable store policies ready for final confirmation prior to launch.
        </p>
      </div>

      {/* Accordion List */}
      <div className="mt-10 divide-y divide-[#121210]/12 border-y border-[#121210]/12 bg-white">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F6F3EC]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#121210]"
              >
                <span className="font-display text-xl sm:text-2xl font-semibold text-[#121210]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#5C5852] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={`panel-${item.id}`}
                  className="px-6 pb-6 text-sm sm:text-base text-[#5C5852] leading-relaxed"
                >
                  <p>{item.answer}</p>
                  {item.isPlaceholderPolicy && (
                    <p className="mt-2 text-xs text-[#7B6746]">
                      Note: Provisional placeholder text — update once final courier and exchange terms are confirmed.
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tailored Size Reference Table */}
      <section id="size-guide" className="mt-14">
        <div className="mb-5">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
            Fit Reference
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#121210]">
            Men’s Size Guide (S – XXL)
          </h2>
        </div>

        <div className="overflow-x-auto bg-white border border-[#121210]/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#121210]/10 bg-[#ECE6DA]/60 text-xs font-semibold uppercase tracking-wider text-[#121210]">
                <th className="py-3.5 px-5">Size</th>
                <th className="py-3.5 px-5">Chest</th>
                <th className="py-3.5 px-5">Shoulder</th>
                <th className="py-3.5 px-5">Waist</th>
                <th className="py-3.5 px-5">Garment Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#121210]/8 text-sm text-[#121210]">
              {SIZE_GUIDE.map((row) => (
                <tr key={row.size} className="hover:bg-[#F6F3EC]/50">
                  <td className="py-3.5 px-5 font-semibold">{row.size}</td>
                  <td className="py-3.5 px-5 tabular-nums">{row.chestInches}</td>
                  <td className="py-3.5 px-5 tabular-nums">{row.shoulderInches}</td>
                  <td className="py-3.5 px-5 tabular-nums">{row.waistInches}</td>
                  <td className="py-3.5 px-5 tabular-nums">{row.lengthInches}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Direct Support Callout */}
      <div className="mt-14 bg-[#121210] text-[#F6F3EC] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">
            Still Have Questions?
          </h2>
          <p className="mt-1.5 text-sm text-[#D6D0C4]">
            Message POSHAAKHOUSE Client Concierge on WhatsApp at {WHATSAPP_NUMBER_DISPLAY}.
          </p>
        </div>
        <a
          href={buildWhatsAppGeneralUrl(
            'Hello Poshaakhouse! I have a customer support question regarding sizing or placing an order.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 px-6 inline-flex items-center justify-center gap-2 bg-[#F6F3EC] text-[#121210] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-white transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp Support</span>
        </a>
      </div>
    </div>
  );
}
