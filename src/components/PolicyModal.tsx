import { X } from 'lucide-react';
import { useEffect } from 'react';
import { PLACEHOLDER_EMAIL, WHATSAPP_NUMBER_DISPLAY } from '../data/catalog';

export type PolicyType = 'privacy' | 'terms' | 'instagram' | 'facebook' | null;

interface PolicyModalProps {
  activePolicy: PolicyType;
  onClose: () => void;
}

export function PolicyModal({ activePolicy, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!activePolicy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePolicy, onClose]);

  if (!activePolicy) return null;

  const contentMap = {
    privacy: {
      title: 'Privacy Policy (Launch Placeholder)',
      body: [
        'This Privacy Policy outline is provided as an editable placeholder prior to full commercial launch of poshaakhouse.in.',
        `POSHAAKHOUSE collects contact information voluntarily submitted through our enquiry form or WhatsApp concierge (${WHATSAPP_NUMBER_DISPLAY}) solely to respond to sizing, product, and order enquiries.`,
        `We do not sell or rent client details to third parties. Before launch, update this section with your registered legal entity name, grievance officer contact, and official domain email (${PLACEHOLDER_EMAIL}).`,
      ],
    },
    terms: {
      title: 'Terms & Conditions (Launch Placeholder)',
      body: [
        'These Terms & Conditions serve as a clean pre-launch placeholder for poshaakhouse.in and can be customized once final dispatch and payment terms are confirmed.',
        'All product prices are displayed in Indian Rupees (INR). Orders confirmed via WhatsApp are subject to garment availability and final dispatch confirmation.',
        'Return, exchange, and courier timelines will follow the official store policies published on the FAQ & Customer Support page upon launch.',
      ],
    },
    instagram: {
      title: 'Instagram — Profile Link Pending',
      body: [
        'The official POSHAAKHOUSE Instagram profile URL (@poshaakhouse.in) has not yet been connected.',
        `In the meantime, explore seasonal releases and request lookbook imagery directly via WhatsApp at ${WHATSAPP_NUMBER_DISPLAY}.`,
      ],
    },
    facebook: {
      title: 'Facebook — Profile Link Pending',
      body: [
        'The official POSHAAKHOUSE Facebook page URL has not yet been connected.',
        `For immediate product assistance, connect directly with our WhatsApp concierge at ${WHATSAPP_NUMBER_DISPLAY}.`,
      ],
    },
  };

  const activeContent = contentMap[activePolicy];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121210]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#F6F3EC] text-[#121210] border border-[#121210]/15 shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#121210]/10">
          <h2 id="policy-modal-title" className="font-display text-2xl font-semibold">
            {activeContent.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#121210]/15 bg-white hover:bg-[#ECE6DA] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm text-[#5C5852] leading-relaxed">
          {activeContent.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#121210]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#121210] text-[#F6F3EC] text-xs font-medium tracking-wide hover:bg-[#2A2926] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
