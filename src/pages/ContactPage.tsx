import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import { submitEnquiry } from '../lib/dataService';
import { EMAIL_REGEX, FIELD_LIMITS, PHONE_REGEX } from '../lib/types';
import type { EnquiryServiceType } from '../lib/types';

interface ContactPageProps {
  preselectedService: EnquiryServiceType;
}

const SERVICE_OPTIONS: EnquiryServiceType[] = [
  'Construction',
  'Interiors',
  'Buy Property',
  'Sell Property',
  'Residential Construction',
  'Commercial Construction',
  'Real Estate Advisory',
];

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<EnquiryServiceType>(preselectedService);
  const [budgetLocation, setBudgetLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  useEffect(() => {
    setServiceType(preselectedService);
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < FIELD_LIMITS.fullNameMin) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!PHONE_REGEX.test(phone.trim())) {
      setErrorMsg('Please enter a valid 10-digit or international phone number.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < FIELD_LIMITS.messageMin) {
      setErrorMsg('Please share a brief note about your project or property requirement.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitEnquiry({
        fullName,
        phone,
        email,
        serviceType,
        budgetLocation,
        message,
      });
      setSubmittedRefId(id);
      setFullName('');
      setPhone('');
      setEmail('');
      setBudgetLocation('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setErrorMsg(
        'Could not save your enquiry right now. Please try again or call us directly on 9319195524.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header band */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#FF9A56] tracking-wide mb-3">
            Contact Us · Direct Advisory Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl mb-5">
            Book a site visit or request a project estimate
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Share your plot size, interior requirement, or property preference. Our team at Gaur City Center responds during working hours (Mon–Fri, 10:00 AM – 6:00 PM).
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4DFD5] p-6 sm:p-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-2">
              Project Enquiry Form
            </h2>
            <p className="text-sm text-[#4F4D47] mb-8">
              All enquiries are routed directly to {BRAND_INFO.legalEntity}.
            </p>

            {submittedRefId ? (
              <div className="border border-[#CBE5D6] bg-[#F3FAF6] p-8 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#1B6E43] mx-auto mb-4" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-2">
                  Enquiry received
                </h3>
                <p className="text-sm text-[#4F4D47] max-w-md mx-auto leading-relaxed mb-4">
                  Thank you for contacting {BRAND_INFO.brandName} ({BRAND_INFO.registeredTitle}). Our advisory desk processes responses during working hours (Mon–Fri, 10:00 AM – 6:00 PM) and will reach out to discuss next steps.
                </p>
                <p className="text-xs text-[#6E6A61] mb-6 tabular-nums">
                  Reference ID: {submittedRefId}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedRefId(null)}
                    className="bg-[#0B1F3A] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#132D52] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                  <a
                    href={BRAND_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#1B6E43] text-[#1B6E43] px-5 py-2.5 text-sm font-medium hover:bg-[#1B6E43]/5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-name" className="block text-sm font-medium text-[#1A1D21] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.fullNameMax}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-phone" className="block text-sm font-medium text-[#1A1D21] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      maxLength={FIELD_LIMITS.phoneMax}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9810012345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] tabular-nums focus:outline-none focus:border-[#F36F21] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-email" className="block text-sm font-medium text-[#1A1D21] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      maxLength={FIELD_LIMITS.emailMax}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-service" className="block text-sm font-medium text-[#1A1D21] mb-1.5">
                      Service Type *
                    </label>
                    <select
                      id="enq-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as EnquiryServiceType)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21] focus:bg-white transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-budget" className="block text-sm font-medium text-[#1A1D21] mb-1.5">
                    Budget / Location Notes
                  </label>
                  <input
                    id="enq-budget"
                    type="text"
                    maxLength={FIELD_LIMITS.budgetLocationMax}
                    value={budgetLocation}
                    onChange={(e) => setBudgetLocation(e.target.value)}
                    placeholder="e.g. Sector 4, 180 sq yd plot · approx. 45L–60L budget"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="enq-message" className="block text-sm font-medium text-[#1A1D21] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="enq-message"
                    required
                    rows={4}
                    maxLength={FIELD_LIMITS.messageMax}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your timeline, construction scope, interior space, or preferred property type..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21] focus:bg-white transition-colors resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm text-[#9B2C2C] bg-[#FFF5F5] border border-[#FEB2B2] px-4 py-3">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#132D52] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4 text-[#FF9A56]" aria-hidden="true" />
                  {submitting ? 'Submitting Enquiry…' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Office Details + Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-[#E4DFD5] p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#C24E0E] tracking-wide mb-2">
                  Office Details
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  {BRAND_INFO.registeredTitle}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#4F4D47]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F36F21] mt-1 shrink-0" aria-hidden="true" />
                  <p className="leading-relaxed text-[#1A1D21]">{BRAND_INFO.officeAddress}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F36F21] shrink-0" aria-hidden="true" />
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="font-semibold text-[#0B1F3A] hover:text-[#C24E0E] transition-colors tabular-nums"
                  >
                    +91 {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#F36F21] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#6E6A61]">Working Hours</p>
                    <p className="text-[#1A1D21] font-medium tabular-nums">{BRAND_INFO.officeHours}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#F36F21] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#D95B12] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#1B6E43] text-[#1B6E43] px-5 py-2.5 text-sm font-semibold hover:bg-[#1B6E43]/5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Embedded Map Frame for Gaur City Center */}
            <div className="bg-white border border-[#E4DFD5] overflow-hidden flex-1 flex flex-col">
              <div className="aspect-[16/11] w-full bg-[#F3F0EA] relative">
                <iframe
                  title="Map showing Gaur City Center, Sector 4, Greater Noida West"
                  src={BRAND_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-[#E4DFD5]">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0B1F3A] truncate">
                    Gaur City Center, Sector 4
                  </p>
                  <p className="text-xs text-[#6E6A61] truncate">
                    Greater Noida West - 201318
                  </p>
                </div>
                <a
                  href={BRAND_INFO.mapExternalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C24E0E] hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0"
                >
                  Open Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
