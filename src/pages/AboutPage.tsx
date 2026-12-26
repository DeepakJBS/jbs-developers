import { ArrowRight, Building2, ClipboardCheck, ShieldCheck, Users } from 'lucide-react';
import { BRAND_INFO, IMAGES, PROCESS_STEPS } from '../data/brandData';
import type { PageRoute } from '../lib/types';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Registered Entity Transparency',
    text: `JBS Developers operates strictly under ${BRAND_INFO.registeredTitle}. All contracts, billing schedules, and material commitments are documented clearly in the company’s name.`,
  },
  {
    icon: ClipboardCheck,
    title: 'Quality Standards at Every Stage',
    text: 'From rebar placement and concrete curing to waterproofing and joinery alignment, we follow stage-wise inspection checklists before moving to the next phase.',
  },
  {
    icon: Building2,
    title: 'Single-Point Turnkey Execution',
    text: 'Instead of coordinating separate civil contractors, electricians, plumbers, and interior carpenters, clients work with one accountable project desk from excavation to handover.',
  },
  {
    icon: Users,
    title: 'Greater Noida West & NCR Focus',
    text: 'Headquartered at Gaur City Center, Sector 4, our engineers and real estate advisors actively track local bylaws, soil conditions, and property trends across Greater Noida West.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page header band */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#FF9A56] tracking-wide mb-3">
            About Us · {BRAND_INFO.legalEntity}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl mb-5">
            Practical engineering, transparent costs &amp; lasting finishes
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            JBS Developers is the customer-facing brand of <strong className="font-semibold text-white">{BRAND_INFO.registeredTitle}</strong>, serving families, businesses, and property investors across Greater Noida West and NCR.
          </p>
        </div>
      </section>

      {/* Story split */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-[#C24E0E] tracking-wide">
              Our Story &amp; Entity Structure
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              Built to remove guesswork from construction &amp; property deals
            </h2>
            <p className="text-base text-[#4F4D47] leading-relaxed">
              Property construction and interior fit-outs often fail because design, structural execution, and material sourcing happen in disconnected silos. JBS Developers was established under <strong className="font-semibold text-[#0B1F3A]">{BRAND_INFO.legalEntity}</strong> to bring civil engineering, interior craftsmanship, and local real estate advisory together under one accountable roof.
            </p>
            <p className="text-base text-[#4F4D47] leading-relaxed">
              Whether we are excavating a residential plot, executing a commercial showroom facade, designing a turnkey apartment interior, or advising a client on a purchase in Greater Noida West, every engagement begins with clear scope definitions and honest pricing expectations.
            </p>
            <div className="pt-4 border-t border-[#E4DFD5] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#6E6A61] mb-1">Registered Name</p>
                <p className="font-semibold text-[#0B1F3A]">{BRAND_INFO.registeredTitle}</p>
              </div>
              <div>
                <p className="text-xs text-[#6E6A61] mb-1">Primary Office</p>
                <p className="font-semibold text-[#0B1F3A]">{BRAND_INFO.officeAddress}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[360px] border border-[#E4DFD5] overflow-hidden bg-[#F3F0EA]">
              <SafeImage
                src={IMAGES.siteProgress}
                alt="Supervised structural construction site by JBS Developers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Principles grid */}
      <section className="bg-[#F3F0EA] border-y border-[#E4DFD5] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#C24E0E] tracking-wide mb-2">
              Operating Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              How JAGDAMBA BUILD SOLUTIONS Pvt. Ltd. delivers accountability
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white border border-[#E4DFD5] p-8">
                <Icon className="w-6 h-6 text-[#F36F21] mb-4" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-3">
                  {title}
                </h3>
                <p className="text-sm sm:text-base text-[#4F4D47] leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Execution workflow */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#C24E0E] tracking-wide mb-2">
            Turnkey Execution Philosophy
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
            From soil &amp; structure to final handover
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-14">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="border-t-2 border-[#F36F21] pt-5">
              <p className="text-xs font-semibold text-[#6E6A61] tabular-nums mb-2">
                Stage {item.step}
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

        <div className="bg-white border border-[#E4DFD5] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-2">
              Meet our team in Greater Noida West
            </h3>
            <p className="text-sm text-[#4F4D47]">
              Stop by {BRAND_INFO.officeAddress} or call {BRAND_INFO.phoneDisplay} to schedule a site consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="border border-[#0B1F3A] text-[#0B1F3A] px-5 py-3 text-sm font-semibold hover:bg-[#F3F0EA] transition-colors cursor-pointer whitespace-nowrap"
            >
              View Project Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-5 py-3 text-sm font-semibold hover:bg-[#132D52] transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Our Office
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
