import { Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PolicyType } from '../components/PolicyModal';
import { PLACEHOLDER_EMAIL, WHATSAPP_NUMBER_DISPLAY } from '../data/catalog';
import { ContactFormData } from '../types';
import { buildWhatsAppGeneralUrl, validateContactForm } from '../utils/storeLogic';

interface ContactPageProps {
  onOpenPolicy: (policy: PolicyType) => void;
}

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: 'Order & Product Enquiry',
  message: '',
};

export function ContactPage({ onOpenPolicy }: ContactPageProps) {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedData(formData);
    setFormData(INITIAL_FORM);
  };

  const whatsappDirectUrl = buildWhatsAppGeneralUrl(
    'Hello Poshaakhouse! I am reaching out from your Contact Us page and would like to speak with your team.'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Header */}
      <div className="pb-8 border-b border-[#121210]/10">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
          Client Concierge
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#121210]">
          Contact Us
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5C5852] max-w-2xl">
          Connect directly with POSHAAKHOUSE for sizing advice, garment availability, or bespoke order assistance.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column: Direct Channels & Location Notice */}
        <div className="lg:col-span-5 space-y-6">
          {/* WhatsApp Primary Card */}
          <div className="bg-[#121210] text-[#F6F3EC] p-6 sm:p-8">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A39D93]">
              Fastest Response
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">
              WhatsApp Concierge
            </h2>
            <p className="mt-2 text-sm text-[#D6D0C4] leading-relaxed">
              Speak directly with our team for immediate garment queries, size guidance, and WhatsApp order confirmation.
            </p>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full h-12 px-5 inline-flex items-center justify-center gap-2 bg-[#F6F3EC] text-[#121210] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>
          </div>

          {/* Phone, Email & Location Details */}
          <div className="bg-white border border-[#121210]/10 p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-3.5">
              <Phone className="w-4 h-4 mt-1 text-[#7B6746] shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5C5852]">
                  Phone & WhatsApp
                </h3>
                <a
                  href="tel:+919667982217"
                  className="mt-1 inline-block text-base font-semibold text-[#121210] tabular-nums hover:underline"
                >
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-[#121210]/8 flex items-start gap-3.5">
              <Mail className="w-4 h-4 mt-1 text-[#7B6746] shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5C5852]">
                  Email Support (Placeholder)
                </h3>
                <p className="mt-1 text-sm font-medium text-[#121210]">{PLACEHOLDER_EMAIL}</p>
                <p className="mt-1 text-xs text-[#5C5852]">
                  Provisional placeholder email ready to be replaced with your official brand inbox.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#121210]/8 flex items-start gap-3.5">
              <MapPin className="w-4 h-4 mt-1 text-[#7B6746] shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5C5852]">
                  Business Location
                </h3>
                <p className="mt-1 text-sm font-medium text-[#121210]">India (poshaakhouse.in)</p>
                <p className="mt-1 text-xs text-[#5C5852] leading-relaxed">
                  Official studio address and interactive Google Maps location will be published here once the physical address is finalized.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#121210]/8">
              <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5C5852]">
                Social Channels
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPolicy('instagram')}
                  className="px-4 py-2 text-xs font-medium border border-[#121210]/20 bg-[#F6F3EC] hover:bg-[#ECE6DA] transition-colors cursor-pointer"
                >
                  Instagram (Placeholder)
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('facebook')}
                  className="px-4 py-2 text-xs font-medium border border-[#121210]/20 bg-[#F6F3EC] hover:bg-[#ECE6DA] transition-colors cursor-pointer"
                >
                  Facebook (Placeholder)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7 bg-white border border-[#121210]/10 p-6 sm:p-10">
          <h2 className="font-display text-3xl font-semibold text-[#121210]">
            Send an Enquiry
          </h2>
          <p className="mt-2 text-sm text-[#5C5852]">
            Complete the form below and our concierge team will respond promptly.
          </p>

          {submittedData ? (
            <div
              role="status"
              className="mt-8 p-6 sm:p-8 bg-[#F6F3EC] border border-[#121210]/15 space-y-4"
            >
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#121210]">
                <Check className="w-5 h-5 text-[#7B6746]" aria-hidden="true" />
                <span>Enquiry Recorded</span>
              </div>
              <p className="text-sm text-[#5C5852] leading-relaxed">
                Thank you, <span className="font-medium text-[#121210]">{submittedData.name}</span>. Your message regarding{' '}
                <span className="font-medium text-[#121210]">{submittedData.subject}</span> has been prepared. For immediate priority response, you may also send this enquiry directly to our WhatsApp desk.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppGeneralUrl(
                    `Hello Poshaakhouse! My name is ${submittedData.name} (${submittedData.email}). Subject: ${submittedData.subject}. ${submittedData.message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 inline-flex items-center gap-2 bg-[#121210] text-[#F6F3EC] text-xs font-medium tracking-wide hover:bg-[#2A2926]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Forward to WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="h-11 px-5 border border-[#121210]/20 bg-white text-xs font-medium text-[#121210] hover:bg-[#ECE6DA] cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#121210] mb-1.5"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full h-11 px-3.5 bg-[#F6F3EC]/60 border border-[#121210]/20 text-sm text-[#121210] focus:outline-none focus:border-[#121210]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#121210] mb-1.5"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 bg-[#F6F3EC]/60 border border-[#121210]/20 text-sm text-[#121210] focus:outline-none focus:border-[#121210]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#121210] mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-11 px-3.5 bg-[#F6F3EC]/60 border border-[#121210]/20 text-sm text-[#121210] focus:outline-none focus:border-[#121210]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#121210] mb-1.5"
                  >
                    Enquiry Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#F6F3EC]/60 border border-[#121210]/20 text-sm text-[#121210] focus:outline-none focus:border-[#121210]"
                  >
                    <option value="Order & Product Enquiry">Order & Product Enquiry</option>
                    <option value="Sizing & Fit Guidance">Sizing & Fit Guidance</option>
                    <option value="Delivery & Tracking">Delivery & Tracking</option>
                    <option value="Corporate / Bulk Gifting">Corporate / Bulk Gifting</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#121210] mb-1.5"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share the product name, preferred size, or question..."
                  className="w-full p-3.5 bg-[#F6F3EC]/60 border border-[#121210]/20 text-sm text-[#121210] focus:outline-none focus:border-[#121210]"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="h-12 px-8 bg-[#121210] text-[#F6F3EC] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#2A2926] transition-colors cursor-pointer"
              >
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
