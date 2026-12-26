import { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import type { PageRoute } from '../lib/types';

interface LayoutProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'career', label: 'Career' },
  { id: 'contact', label: 'Contact Us' },
];

export function Layout({ activePage, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1D21]">
      {/* Strict 3-zone top bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] sm:h-[78px] flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Official JBS Developers Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label="JBS Developers — Go to Home page"
            className="inline-flex items-center shrink-0 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36F21] focus-visible:ring-offset-2 rounded-sm"
          >
            <img
              src="/assets/aistudio/JBS_DEVELOPERS_LOGO_a89a93ad.png"
              alt="JBS Developers — JAGDAMBA BUILD SOLUTIONS Pvt. Ltd."
              className="h-[38px] sm:h-[48px] w-auto object-contain block"
            />
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4F4D47]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36F21] focus-visible:ring-offset-4 ${
                    isActive
                      ? 'text-[#0B1F3A] font-semibold'
                      : 'text-[#4F4D47] hover:text-[#0B1F3A]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#F36F21] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BRAND_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#132D52] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36F21] focus-visible:ring-offset-2"
            >
              <Phone className="w-4 h-4 text-[#F36F21]" aria-hidden="true" />
              Call {BRAND_INFO.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#E4DFD5] bg-white text-[#0B1F3A] hover:bg-[#F3F0EA] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4DFD5] bg-white">
            <nav aria-label="Mobile navigation" className="px-5 py-4 flex flex-col divide-y divide-[#E4DFD5]">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-3.5 text-base font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-[#C24E0E] font-semibold' : 'text-[#1A1D21]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] text-white px-5 py-3 text-sm font-medium tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F36F21]" aria-hidden="true" />
                  Call {BRAND_INFO.phoneDisplay}
                </a>
                <a
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#0B1F3A] text-[#0B1F3A] bg-white px-5 py-3 text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4 text-[#1E7E4A]" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main page content */}
      <main className="flex-1">{children}</main>

      {/* Quiet architectural footer */}
      <footer className="bg-[#0B1F3A] text-[#E6E3DC] border-t border-[#1D3557]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1D3557]">
            <div className="md:col-span-5 space-y-5">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                aria-label="JBS Developers — Back to Home"
                className="inline-block bg-white rounded-xl px-5 py-3.5 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36F21]"
              >
                <img
                  src="/assets/aistudio/JBS_DEVELOPERS_LOGO_a89a93ad.png"
                  alt="JBS Developers — JAGDAMBA BUILD SOLUTIONS Pvt. Ltd."
                  className="h-16 sm:h-20 w-auto object-contain block"
                />
              </button>
              <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-md">
                Operated under <strong className="font-semibold text-white">{BRAND_INFO.registeredTitle}</strong>.
                Delivering end-to-end commercial and residential construction, turnkey interiors, and property advisory across Greater Noida West &amp; NCR.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#F36F21] text-white px-4 py-2.5 text-sm font-medium hover:bg-[#D95B12] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {BRAND_INFO.phoneDisplay}
                </a>
                <a
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#32517B] text-white px-4 py-2.5 text-sm font-medium hover:bg-[#132D52] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className="hover:text-[#FF9A56] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
                Registered Office
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                {BRAND_INFO.legalEntity}
                <br />
                {BRAND_INFO.officeAddress}
              </p>
              <p className="text-sm text-[#94A3B8] tabular-nums leading-relaxed">
                Customer Service: {BRAND_INFO.phoneDisplay}
                <br />
                Working Hours: {BRAND_INFO.officeHours}
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#94A3B8] leading-relaxed">
            <p>
              © {new Date().getFullYear()} {BRAND_INFO.brandName} · Operated by {BRAND_INFO.registeredTitle}. All rights reserved.
            </p>
            <p className="max-w-xl md:text-right">
              Disclaimer: Visuals shown represent architectural styles, design finishes, and illustrative site progress. Final project specifications, materials, pricing, and timelines are governed strictly by the executed agreement and BOQ.
            </p>
          </div>
        </div>
      </footer>

      {/* Persistent floating Call & WhatsApp quick dock (compact, respects 15% mobile sticky cap) */}
      <div
        aria-label="Quick contact actions"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5"
      >
        <a
          href={BRAND_INFO.phoneHref}
          aria-label={`Call JBS Developers on ${BRAND_INFO.phoneDisplay}`}
          className="inline-flex items-center gap-2 h-11 px-4 bg-[#0B1F3A] text-white text-sm font-medium border border-[#27436B] shadow-lg hover:bg-[#132D52] transition-colors whitespace-nowrap tabular-nums"
        >
          <Phone className="w-4 h-4 text-[#FF9A56]" aria-hidden="true" />
          <span className="hidden sm:inline">Call</span>
        </a>
        <a
          href={BRAND_INFO.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Send a WhatsApp enquiry to JBS Developers"
          className="inline-flex items-center gap-2 h-11 px-4 bg-[#1B6E43] text-white text-sm font-medium shadow-lg hover:bg-[#155936] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
