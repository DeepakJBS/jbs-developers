import { useState } from 'react';
import { ArrowRight, Briefcase, CheckCircle2, MapPin, X } from 'lucide-react';
import { BRAND_INFO, CAREER_ROLES } from '../data/brandData';
import { submitJobApplication } from '../lib/dataService';
import { EMAIL_REGEX, FIELD_LIMITS, HTTPS_URL_REGEX, PHONE_REGEX } from '../lib/types';
import type { CareerRole } from '../lib/types';

type DeptFilter = 'All' | CareerRole['department'];
const DEPT_FILTERS: DeptFilter[] = ['All', 'Engineering', 'Design', 'Sales', 'Operations'];

export function CareerPage() {
  const [filter, setFilter] = useState<DeptFilter>('All');
  const [activeRole, setActiveRole] = useState<CareerRole | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [experience, setExperience] = useState('');
  const [resumeLink, setResumeLink] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  const filteredRoles =
    filter === 'All'
      ? CAREER_ROLES
      : CAREER_ROLES.filter((role) => role.department === filter);

  const openApplicationDrawer = (role?: CareerRole) => {
    setActiveRole(role ?? null);
    setRoleTitle(role ? role.title : CAREER_ROLES[0].title);
    setErrorMsg(null);
    setSubmittedRefId(null);
    setDrawerOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < FIELD_LIMITS.fullNameMin) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!PHONE_REGEX.test(phone.trim())) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!experience.trim()) {
      setErrorMsg('Please enter your years of experience (e.g. 2 years).');
      return;
    }
    if (resumeLink.trim() && !HTTPS_URL_REGEX.test(resumeLink.trim())) {
      setErrorMsg('Resume link must start with https:// (for example a Google Drive or LinkedIn URL).');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitJobApplication({
        fullName,
        phone,
        email,
        role: roleTitle,
        experience,
        resumeLink,
        notes,
      });
      setSubmittedRefId(id);
      setFullName('');
      setPhone('');
      setEmail('');
      setExperience('');
      setResumeLink('');
      setNotes('');
    } catch (err) {
      console.error(err);
      setErrorMsg('Could not submit your application right now. Please try again shortly.');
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
            Careers · {BRAND_INFO.legalEntity}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl mb-5">
            Build lasting projects with our on-site &amp; studio teams
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            We are growing our civil engineering, interior design, supervision, and real estate advisory teams in Greater Noida West.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        {/* Filter Bar + General Application CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E4DFD5]">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F0EA] border border-[#E4DFD5]">
            {DEPT_FILTERS.map((dept) => {
              const active = filter === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setFilter(dept)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#4F4D47] hover:text-[#0B1F3A]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => openApplicationDrawer()}
            className="inline-flex items-center justify-center gap-2 border border-[#0B1F3A] text-[#0B1F3A] bg-white px-5 py-2.5 text-sm font-semibold hover:bg-[#0B1F3A] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Submit General Application
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Open Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRoles.map((role) => (
            <article
              key={role.id}
              className="bg-white border border-[#E4DFD5] p-7 flex flex-col justify-between transition-colors hover:border-[#F36F21]"
            >
              <div>
                <p className="text-xs text-[#6E6A61] mb-2">
                  {role.department} · {role.type} · {role.experience}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-3">
                  {role.title}
                </h2>
                <p className="text-sm text-[#4F4D47] leading-relaxed mb-5">
                  {role.summary}
                </p>
                <ul className="space-y-2 mb-6 text-sm text-[#1A1D21]">
                  {role.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#F36F21] font-bold leading-snug" aria-hidden="true">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#E4DFD5] flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#6E6A61]">
                  <MapPin className="w-3.5 h-3.5 text-[#F36F21]" aria-hidden="true" />
                  {role.location}
                </span>
                <button
                  type="button"
                  onClick={() => openApplicationDrawer(role)}
                  className="inline-flex items-center gap-1.5 bg-[#0B1F3A] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#132D52] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Apply Now
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredRoles.length === 0 && (
          <div className="text-center py-16 border border-[#E4DFD5] bg-white">
            <Briefcase className="w-8 h-8 text-[#F36F21] mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm text-[#4F4D47]">
              No roles currently listed under {filter}. You can still submit a general application above.
            </p>
          </div>
        )}
      </section>

      {/* Slide-over Application Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0B1F3A]/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="w-full max-w-lg bg-[#FAF9F6] h-full overflow-y-auto border-l border-[#E4DFD5] p-6 sm:p-8 flex flex-col">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4DFD5] mb-6">
              <div>
                <p className="text-xs font-semibold text-[#C24E0E] mb-1">
                  Application Form
                </p>
                <h2 id="career-drawer-title" className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  {activeRole ? activeRole.title : 'Apply to JBS Developers'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close application drawer"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#E4DFD5] bg-white text-[#0B1F3A] hover:bg-[#F3F0EA] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedRefId ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
                <CheckCircle2 className="w-11 h-11 text-[#1B6E43] mb-4" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-2">
                  Application submitted
                </h3>
                <p className="text-sm text-[#4F4D47] max-w-sm leading-relaxed mb-4">
                  Thank you for applying to {BRAND_INFO.brandName}. Our hiring desk reviews submissions every week and will contact shortlisted candidates.
                </p>
                <p className="text-xs text-[#6E6A61] mb-6 tabular-nums">
                  Reference ID: {submittedRefId}
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="bg-[#0B1F3A] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#132D52] cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 flex-1" noValidate>
                <div>
                  <label htmlFor="app-name" className="block text-sm font-medium text-[#1A1D21] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.fullNameMax}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Amit Verma"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="app-phone" className="block text-sm font-medium text-[#1A1D21] mb-1">
                      Phone *
                    </label>
                    <input
                      id="app-phone"
                      type="tel"
                      required
                      maxLength={FIELD_LIMITS.phoneMax}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9810012345"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C6] text-[#0B1F3A] tabular-nums focus:outline-none focus:border-[#F36F21]"
                    />
                  </div>
                  <div>
                    <label htmlFor="app-email" className="block text-sm font-medium text-[#1A1D21] mb-1">
                      Email *
                    </label>
                    <input
                      id="app-email"
                      type="email"
                      required
                      maxLength={FIELD_LIMITS.emailMax}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="app-role" className="block text-sm font-medium text-[#1A1D21] mb-1">
                      Role *
                    </label>
                    <select
                      id="app-role"
                      value={roleTitle}
                      onChange={(e) => setRoleTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                    >
                      {CAREER_ROLES.map((r) => (
                        <option key={r.id} value={r.title}>
                          {r.title}
                        </option>
                      ))}
                      <option value="Other / General Role">Other / General Role</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="app-exp" className="block text-sm font-medium text-[#1A1D21] mb-1">
                      Experience *
                    </label>
                    <input
                      id="app-exp"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.experienceMax}
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="e.g. 3 years"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="app-resume" className="block text-sm font-medium text-[#1A1D21] mb-1">
                    Resume / Portfolio Link (optional)
                  </label>
                  <input
                    id="app-resume"
                    type="url"
                    maxLength={FIELD_LIMITS.resumeLinkMax}
                    value={resumeLink}
                    onChange={(e) => setResumeLink(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                  />
                </div>

                <div>
                  <label htmlFor="app-notes" className="block text-sm font-medium text-[#1A1D21] mb-1">
                    Notes / Key Projects
                  </label>
                  <textarea
                    id="app-notes"
                    rows={4}
                    maxLength={FIELD_LIMITS.notesMax}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly highlight sites supervised, software skills, or notice period..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21] resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm text-[#9B2C2C] bg-[#FFF5F5] border border-[#FEB2B2] px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-[#0B1F3A] text-white px-5 py-3 text-sm font-semibold hover:bg-[#132D52] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Submitting…' : 'Submit Application'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="border border-[#D8D2C6] bg-white text-[#1A1D21] px-4 py-3 text-sm font-medium hover:bg-[#F3F0EA] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
