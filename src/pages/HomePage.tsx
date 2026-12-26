import { ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO, IMAGES, PROCESS_STEPS, SERVICES } from '../data/brandData';
import type { EnquiryServiceType, GalleryPhotoRecord, PageRoute } from '../lib/types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  galleryPhotos: GalleryPhotoRecord[];
  onNavigate: (page: PageRoute) => void;
  onRequestQuote: (service: EnquiryServiceType) => void;
  onSelectPhoto: (photo: GalleryPhotoRecord) => void;
}

export function HomePage({
  galleryPhotos,
  onNavigate,
  onRequestQuote,
  onSelectPhoto,
}: HomePageProps) {
  const featuredPhotos = galleryPhotos.slice(0, 4);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.hero}
            alt="JBS Developers commercial and residential architecture in Greater Noida West"
            loading="eager"
            className="w-full h-full object-cover opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/75 to-[#0B1F3A]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#FF9A56] mb-4">
              {BRAND_INFO.legalEntity}
              <span className="mx-2 text-white/40" aria-hidden="true">·</span>
              {BRAND_INFO.regionLabel}
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-white mb-6">
              Foundation to Finish Construction, Interiors &amp; Real Estate
            </h1>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed mb-9 max-w-xl">
              Single-team accountability for residential homes, commercial complexes, turnkey interiors, and property sale or purchase across Greater Noida West.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 bg-[#F36F21] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[#D95B12] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9A56] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3A]"
              >
                Book Site Visit / Enquire
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 border border-white/40 bg-white/10 backdrop-blur-sm text-white px-6 py-3.5 text-sm font-semibold hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3A]"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width factual anchor strip directly below Hero */}
      <section className="bg-white border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DFD5]">
          <div className="py-6 sm:pr-6">
            <p className="text-xs font-medium text-[#6E6A61] mb-1">Registered Entity</p>
            <p className="text-sm font-semibold text-[#0B1F3A]">{BRAND_INFO.legalEntity}</p>
          </div>
          <div className="py-6 sm:px-6">
            <p className="text-xs font-medium text-[#6E6A61] mb-1">Office Location</p>
            <p className="text-sm font-semibold text-[#0B1F3A]">Gaur City Center, Sector 4</p>
          </div>
          <div className="py-6 sm:px-6">
            <p className="text-xs font-medium text-[#6E6A61] mb-1">Delivery Scope</p>
            <p className="text-sm font-semibold text-[#0B1F3A]">Structure, Interiors &amp; Advisory</p>
          </div>
          <div className="py-6 sm:pl-6">
            <p className="text-xs font-medium text-[#6E6A61] mb-1">Direct Enquiry Line</p>
            <a
              href={BRAND_INFO.phoneHref}
              className="text-sm font-semibold text-[#C24E0E] hover:text-[#0B1F3A] transition-colors tabular-nums"
            >
              +91 {BRAND_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Core Capabilities Overview (4 cards) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#C24E0E] tracking-wide mb-2">
              Core Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              Built for homeowners, businesses &amp; property investors
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#C24E0E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            View full service scope
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-[#E4DFD5] flex flex-col overflow-hidden transition-colors hover:border-[#F36F21]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F3F0EA]">
                <SafeImage
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#6E6A61] mb-2 tabular-nums">
                  {service.number} · {service.shortTitle}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0B1F3A] mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-[#4F4D47] leading-relaxed mb-6 flex-1">
                  {service.summary}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-[#E4DFD5]">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(service.enquiryValue)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C24E0E] hover:text-[#0B1F3A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Request Quote
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Gallery Preview Strip */}
      <section className="bg-[#F3F0EA] border-y border-[#E4DFD5] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#C24E0E] tracking-wide mb-2">
                Recent Work &amp; Progress
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
                Featured Project Gallery
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#C24E0E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Open full gallery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo)}
                className="group text-left bg-white border border-[#E4DFD5] overflow-hidden cursor-pointer hover:border-[#F36F21] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36F21]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E4DFD5]">
                  <SafeImage
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#6E6A61] mb-1 truncate">
                    {photo.category} · {photo.date}
                  </p>
                  <h3 className="text-sm font-semibold text-[#0B1F3A] line-clamp-1 mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-[#4F4D47] flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-[#F36F21] shrink-0" aria-hidden="true" />
                    <span className="truncate">{photo.location}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Turnkey Process Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#C24E0E] tracking-wide mb-2">
              Why Clients Choose JBS Developers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight mb-5">
              One registered company from drawing board to handover
            </h2>
            <p className="text-base text-[#4F4D47] leading-relaxed mb-8">
              Operating under <strong className="font-semibold text-[#0B1F3A]">{BRAND_INFO.registeredTitle}</strong>, we eliminate fragmented contractor handoffs with clear BOQs, supervised structural work, and scheduled progress photography.
            </p>
            <ul className="space-y-3.5 text-sm text-[#1A1D21]">
              {[
                'Written specifications, brand lists & milestone payment schedules',
                'Dedicated site supervision from excavation to final painting',
                'Integrated interior design so civil and woodwork align cleanly',
                'Local market guidance across Greater Noida West & Sector 4',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#F36F21] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#E4DFD5] p-6"
              >
                <p className="text-xs font-semibold text-[#C24E0E] tabular-nums mb-3">
                  {item.step}. Workflow Stage
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0B1F3A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4F4D47] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA band */}
      <section className="bg-[#132D52] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight mb-3">
              Planning a construction, interior fit-out, or property deal?
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Visit our office at {BRAND_INFO.officeAddress} or speak directly with our project advisory desk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 bg-[#F36F21] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[#D95B12] transition-colors cursor-pointer whitespace-nowrap"
            >
              Book Site Visit
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={BRAND_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#FF9A56]" aria-hidden="true" />
              {BRAND_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
