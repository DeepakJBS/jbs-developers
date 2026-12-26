import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/brandData';
import type { EnquiryServiceType } from '../lib/types';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onRequestQuote: (service: EnquiryServiceType) => void;
}

export function ServicesPage({ onRequestQuote }: ServicesPageProps) {
  return (
    <div>
      {/* Header band */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#FF9A56] tracking-wide mb-3">
            End-to-End Services · {BRAND_INFO.legalEntity}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl mb-5">
            Construction, turnkey interiors &amp; real estate advisory
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Clear deliverables across every stage — select a service below to request a tailored quote and site visit with your requirement pre-selected.
          </p>
        </div>
      </section>

      {/* Alternating Service Sections */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 space-y-20">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={service.id}
              id={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-[#E4DFD5] last:border-b-0 last:pb-0"
            >
              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="h-full min-h-[300px] border border-[#E4DFD5] overflow-hidden bg-[#F3F0EA]">
                  <SafeImage
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 flex flex-col justify-center ${isReversed ? 'lg:order-1' : ''}`}>
                <p className="text-xs font-semibold text-[#C24E0E] tracking-wide tabular-nums mb-3">
                  {service.number}. Service Scope · {service.bestFor}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight mb-4">
                  {service.title}
                </h2>
                <p className="text-base text-[#4F4D47] leading-relaxed mb-6">
                  {service.summary}
                </p>

                <ul className="space-y-3 mb-7">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#1A1D21]">
                      <CheckCircle2 className="w-4 h-4 text-[#F36F21] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-[#6E6A61] mb-6">
                  {service.timelineNote}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(service.enquiryValue)}
                    className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-6 py-3 text-sm font-semibold hover:bg-[#132D52] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36F21] focus-visible:ring-offset-2"
                  >
                    Request Quote
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-2 border border-[#E4DFD5] bg-white text-[#0B1F3A] px-5 py-3 text-sm font-medium hover:border-[#0B1F3A] transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F36F21]" aria-hidden="true" />
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
