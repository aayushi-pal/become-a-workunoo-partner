import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  X,
} from 'lucide-react';
import {
  PARTNER_BENEFITS,
  PARTNER_COMMITMENTS,
  PARTNER_FAQS,
  PARTNER_TIERS,
  type PartnerTierId,
} from '../data/partnerData';

export type ModalKind =
  | null
  | 'apply'
  | 'dashboard'
  | 'signin'
  | 'benefits'
  | 'levels'
  | 'commitments'
  | 'faq';

interface LandingModalsProps {
  activeModal: ModalKind;
  onClose: () => void;
  onOpenModal: (kind: ModalKind) => void;
  selectedTier: PartnerTierId;
  onSelectTier: (tierId: PartnerTierId) => void;
}

const FOCUS_OPTIONS = [
  'Smart Candidate Match & Search',
  'AI Screening Interviews',
  'Skill & Role Assessments',
  'Verified Profiles & Fraud Safeguards',
  'Resume, ATS & Candidate Coaching',
  'Employer Showcase & ATS APIs',
];

export default function LandingModals({
  activeModal,
  onClose,
  onOpenModal,
  selectedTier,
  onSelectTier,
}: LandingModalsProps) {
  const [companyName, setCompanyName] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [teamSize, setTeamSize] = useState('5–15 people');
  const [focusAreas, setFocusAreas] = useState<string[]>(['Smart Candidate Match & Search']);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(PARTNER_FAQS[0].id);

  // Sign-in state
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [signInNotice, setSignInNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeModal) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeModal, onClose]);

  const toggleFocus = (area: string) => {
    setFocusAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid work email.';
    }
    if (!phone.trim() || phone.trim().length < 6) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!country.trim()) nextErrors.country = 'Country or region is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmittedRef(`WU-PRT-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitting(false);
    }, 380);
  };

  const handleSignIn = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signInEmail.trim()) || !signInPassword.trim()) {
      setSignInNotice('Please enter your partner email and password.');
      return;
    }
    setSignInNotice(`Signed in preview session for ${signInEmail}. Opening Partner Dashboard...`);
    setTimeout(() => {
      setSignInNotice(null);
      onOpenModal('dashboard');
    }, 650);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setCompanyName('');
    setFullName('');
    setEmail('');
    setPhone('');
    setCountry('');
    setNotes('');
    setErrors({});
  };

  const activeTierMeta = PARTNER_TIERS.find((t) => t.id === selectedTier);
  const isProgramTab =
    activeModal === 'levels' ||
    activeModal === 'benefits' ||
    activeModal === 'commitments' ||
    activeModal === 'faq';

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl border border-neutral-200 shadow-2xl"
          >
            {/* Modal Top Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 sm:px-8 py-4.5 border-b border-neutral-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 overflow-x-auto">
                {activeModal === 'apply' && (
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0066FF]">
                    Become a Workunoo Partner
                  </h2>
                )}
                {activeModal === 'dashboard' && (
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0066FF]">
                    Partner Dashboard Preview
                  </h2>
                )}
                {activeModal === 'signin' && (
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0066FF]">
                    Workunoo Partner Sign In
                  </h2>
                )}
                {isProgramTab && (
                  <div className="flex items-center gap-1 p-1 bg-[#F8F9FA] rounded-lg border border-neutral-200">
                    {(
                      [
                        { id: 'levels', label: 'Partner Levels' },
                        { id: 'benefits', label: 'Benefits' },
                        { id: 'commitments', label: 'Requirements' },
                        { id: 'faq', label: 'FAQ' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => onOpenModal(tab.id)}
                        className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeModal === tab.id
                            ? 'bg-[#0066FF] text-white'
                            : 'text-[#4A4650] hover:text-[#081B33]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-11 h-11 rounded-lg flex items-center justify-center text-[#5A5560] hover:bg-neutral-100 hover:text-[#081B33] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 text-[15px]">
              {activeModal === 'dashboard' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0EA5E9]">
                        Partner Portal Workspace
                      </p>
                      <h3 className="font-ui text-xl font-bold text-[#081B33]">
                        Track leads, certified staff, and recurring commissions
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenModal('apply')}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-md transition-colors cursor-pointer"
                    >
                      Request Partner Access
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl border border-neutral-200 bg-[#F8F9FA]">
                      <div className="text-sm text-[#5A5560]">Current Level</div>
                      <div className="font-ui text-2xl font-extrabold text-[#0066FF] mt-1">
                        Pro Partner
                      </div>
                      <div className="text-xs text-[#5A5560] mt-0.5">15% Plan Share</div>
                    </div>
                    <div className="p-4 rounded-xl border border-neutral-200 bg-[#F8F9FA]">
                      <div className="text-sm text-[#5A5560]">Verified Teams (YTD)</div>
                      <div className="font-ui text-2xl font-extrabold text-[#081B33] tabular-nums mt-1">
                        112 / 300
                      </div>
                      <div className="text-xs text-[#0EA5E9] mt-0.5">Toward Elite Tier</div>
                    </div>
                    <div className="p-4 rounded-xl border border-neutral-200 bg-[#F8F9FA]">
                      <div className="text-sm text-[#5A5560]">Certified Staff</div>
                      <div className="font-ui text-2xl font-extrabold text-[#081B33] tabular-nums mt-1">
                        4 Active
                      </div>
                      <div className="text-xs text-[#5A5560] mt-0.5">Smart Match &amp; AI</div>
                    </div>
                    <div className="p-4 rounded-xl border border-neutral-200 bg-[#F8F9FA]">
                      <div className="text-sm text-[#5A5560]">Retention Rate</div>
                      <div className="font-ui text-2xl font-extrabold text-[#0EA5E9] tabular-nums mt-1">
                        86.4%
                      </div>
                      <div className="text-xs text-[#5A5560] mt-0.5">Above 70% Pro min</div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-neutral-200 overflow-hidden">
                    <div className="px-4 py-3 bg-[#F8F9FA] border-b border-neutral-200 text-sm font-semibold text-[#081B33]">
                      Active Employer Hiring Pipelines
                    </div>
                    <table className="w-full text-left text-sm sm:text-[15px]">
                      <thead className="border-b border-neutral-200 text-[#5A5560]">
                        <tr>
                          <th className="py-2.5 px-4 font-medium">Employer Account</th>
                          <th className="py-2.5 px-4 font-medium">Workunoo Suite</th>
                          <th className="py-2.5 px-4 font-medium">Roles</th>
                          <th className="py-2.5 px-4 font-medium">Stage</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200">
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[#081B33]">Nordic Tech Labs</td>
                          <td className="py-2.5 px-4 text-[#4A4650]">Smart Match + AI Screening</td>
                          <td className="py-2.5 px-4 tabular-nums">45</td>
                          <td className="py-2.5 px-4 font-medium text-[#0EA5E9]">Live Hiring</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[#081B33]">FinBridge Systems</td>
                          <td className="py-2.5 px-4 text-[#4A4650]">Skill Assessments + Verified Badges</td>
                          <td className="py-2.5 px-4 tabular-nums">80</td>
                          <td className="py-2.5 px-4 font-medium text-[#0066FF]">Joint Demo</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[#081B33]">CloudScale Studios</td>
                          <td className="py-2.5 px-4 text-[#4A4650]">Plain-English Search + Reviews</td>
                          <td className="py-2.5 px-4 tabular-nums">28</td>
                          <td className="py-2.5 px-4 font-medium text-[#4A4650]">Discovery</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeModal === 'signin' && (
                <form onSubmit={handleSignIn} className="max-w-md mx-auto space-y-4 py-2">
                  <p className="text-sm text-[#4A4650]">
                    Sign in to access your Workunoo Partner Portal, AI Sandbox API tokens, and
                    Partner Manager workspace.
                  </p>
                  <div>
                    <label htmlFor="signin-email" className="block text-xs font-semibold text-[#081B33] mb-1">
                      Work Email
                    </label>
                    <input
                      id="signin-email"
                      type="email"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      placeholder="partner@company.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>
                  <div>
                    <label htmlFor="signin-password" className="block text-xs font-semibold text-[#081B33] mb-1">
                      Password
                    </label>
                    <input
                      id="signin-password"
                      type="password"
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>
                  {signInNotice && (
                    <p className="text-xs font-medium text-[#0EA5E9]">{signInNotice}</p>
                  )}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenModal('apply')}
                      className="text-xs font-semibold text-[#0066FF] hover:underline cursor-pointer"
                    >
                      Not a partner yet? Apply now
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-md transition-colors cursor-pointer"
                    >
                      Sign in
                    </button>
                  </div>
                </form>
              )}

              {activeModal === 'apply' && (
                <div>
                  {submittedRef ? (
                    <div className="py-4">
                      <div className="flex items-center gap-3 text-[#0EA5E9] mb-3">
                        <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                        <h3 className="font-ui text-xl font-bold text-[#081B33]">
                          Application Submitted Successfully
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-[#4A4650] mb-6">
                        Thank you, <strong className="text-[#081B33]">{fullName}</strong>. Your
                        inquiry for <strong className="text-[#081B33]">{companyName}</strong> under
                        the <strong className="text-[#0066FF]">{activeTierMeta?.name}</strong>{' '}
                        Partner track has been received.
                      </p>
                      <dl className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#F8F9FA] border border-neutral-200 text-sm mb-6">
                        <div>
                          <dt className="text-xs text-[#5A5560]">Reference ID</dt>
                          <dd className="font-ui font-semibold text-[#081B33] tabular-nums mt-0.5">
                            {submittedRef}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#5A5560]">Partner Level</dt>
                          <dd className="font-semibold text-[#0066FF] mt-0.5">
                            {activeTierMeta?.name} Partner
                          </dd>
                        </div>
                      </dl>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-4 py-2.5 text-sm font-semibold text-[#0066FF] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-md transition-colors cursor-pointer"
                        >
                          Submit Another Inquiry
                        </button>
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-md transition-colors cursor-pointer"
                        >
                          Back to Home
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <p className="text-sm text-[#4A4650]">
                        Share your agency or consultancy details to connect with a Workunoo Partner
                        Manager about onboarding employers, verified hiring tools, and commissions.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="modal-company" className="block text-xs font-semibold text-[#081B33] mb-1">
                            Company Name *
                          </label>
                          <input
                            id="modal-company"
                            type="text"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            placeholder="Acme Consulting"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                          />
                          {errors.companyName && <p className="text-xs text-red-700 mt-1">{errors.companyName}</p>}
                        </div>
                        <div>
                          <label htmlFor="modal-name" className="block text-xs font-semibold text-[#081B33] mb-1">
                            Your Full Name *
                          </label>
                          <input
                            id="modal-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Alex Mercer"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                          />
                          {errors.fullName && <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>}
                        </div>
                        <div>
                          <label htmlFor="modal-email" className="block text-xs font-semibold text-[#081B33] mb-1">
                            Work Email *
                          </label>
                          <input
                            id="modal-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@acmeconsulting.com"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                          />
                          {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                        </div>
                        <div>
                          <label htmlFor="modal-phone" className="block text-xs font-semibold text-[#081B33] mb-1">
                            Phone Number *
                          </label>
                          <input
                            id="modal-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+1 (555) 234-5678"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                          />
                          {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                        </div>
                        <div>
                          <label htmlFor="modal-country" className="block text-xs font-semibold text-[#081B33] mb-1">
                            Country / Region *
                          </label>
                          <input
                            id="modal-country"
                            type="text"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            placeholder="United States / Belgium / India"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                          />
                          {errors.country && <p className="text-xs text-red-700 mt-1">{errors.country}</p>}
                        </div>
                        <div>
                          <label htmlFor="modal-tier" className="block text-xs font-semibold text-[#081B33] mb-1">
                            Target Partnership Level
                          </label>
                          <select
                            id="modal-tier"
                            value={selectedTier}
                            onChange={(e) => onSelectTier(e.target.value as PartnerTierId)}
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white focus:outline-none focus:border-[#0066FF]"
                          >
                            <option value="starter">Starter Partner (Entry)</option>
                            <option value="verified">Verified Partner (10+ teams/yr)</option>
                            <option value="pro">Pro Partner (75+ teams/yr)</option>
                            <option value="elite">Elite Partner (300+ teams/yr)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-semibold text-[#081B33] mb-2">
                          Primary Focus Areas ({teamSize})
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {FOCUS_OPTIONS.map((area) => {
                            const checked = focusAreas.includes(area);
                            return (
                              <label
                                key={area}
                                className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs sm:text-sm cursor-pointer ${
                                  checked
                                    ? 'border-[#0066FF] bg-[#EFF6FF]/60 text-[#081B33]'
                                    : 'border-neutral-200 text-[#4A4650]'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleFocus(area)}
                                  className="accent-[#0066FF]"
                                />
                                <span>{area}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="modal-notes" className="block text-xs font-semibold text-[#081B33] mb-1">
                          Company Size &amp; Notes
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <select
                            value={teamSize}
                            onChange={(e) => setTeamSize(e.target.value)}
                            aria-label="Company Size"
                            className="px-3 py-2 text-sm rounded-md border border-neutral-300 bg-white focus:outline-none focus:border-[#0066FF]"
                          >
                            <option value="1–4 people">1–4 people</option>
                            <option value="5–15 people">5–15 people</option>
                            <option value="16–50 people">16–50 people</option>
                            <option value="51+ people">51+ people</option>
                          </select>
                          <input
                            id="modal-notes"
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Target industries or timeline (optional)"
                            className="sm:col-span-2 px-3.5 py-2 text-sm rounded-md border border-neutral-300 focus:outline-none focus:border-[#0066FF]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-4 py-2.5 text-sm font-medium text-[#4A4650] hover:text-[#081B33] cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-md transition-colors cursor-pointer"
                        >
                          <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {activeModal === 'levels' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-4xl font-bold text-[#081B33]">
                      Partnership Levels &amp; Requirements
                    </h3>
                    <p className="text-base text-[#4A4650] mt-1">
                      Annual user targets, certified staff, retention benchmarks, and license commissions.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {PARTNER_TIERS.map((tier) => (
                      <div
                        key={tier.id}
                        className="p-4 rounded-xl border border-neutral-200 bg-[#F8F9FA] flex flex-col justify-between"
                      >
                        <div>
                          <div className="text-sm text-[#5A5560]">{tier.category}</div>
                          <div className="font-ui text-2xl font-extrabold text-[#081B33] mt-0.5 mb-2">
                            {tier.name}
                          </div>
                          <dl className="space-y-2 text-sm border-t border-neutral-200 pt-3">
                            <div className="flex justify-between">
                              <dt className="text-[#5A5560]">New users/yr</dt>
                              <dd className="font-semibold tabular-nums">{tier.newUsersPerYear}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-[#5A5560]">Certified</dt>
                              <dd className="font-semibold tabular-nums">{tier.certifiedResources}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-[#5A5560]">Retention</dt>
                              <dd className="font-semibold tabular-nums">{tier.retentionRate}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-[#5A5560]">Commission</dt>
                              <dd className="font-bold text-[#0EA5E9] tabular-nums">{tier.licenseCommission}</dd>
                            </div>
                          </dl>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectTier(tier.id);
                            onOpenModal('apply');
                          }}
                          className="mt-4 w-full py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-md transition-colors cursor-pointer"
                        >
                          Select {tier.name}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === 'benefits' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-4xl font-bold text-[#081B33]">
                      Why become a Workunoo Partner?
                    </h3>
                    <p className="text-base text-[#4A4650] mt-1">
                      Workunoo will not take % from partner services—you keep 100% of your service fees.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PARTNER_BENEFITS.map((b) => (
                      <div key={b.id} className="p-5 rounded-xl border border-neutral-200 bg-[#F8F9FA]">
                        <div className="text-sm font-semibold text-[#0EA5E9] mb-1">{b.kicker}</div>
                        <div className="font-ui text-lg font-bold text-[#081B33] mb-1.5">{b.title}</div>
                        <p className="text-sm text-[#4A4650] leading-relaxed">{b.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === 'commitments' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-4xl font-bold text-[#081B33]">
                      What does Workunoo expect from its Partners?
                    </h3>
                  </div>
                  <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                    {PARTNER_COMMITMENTS.map((c) => (
                      <div key={c.number} className="py-4 flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#0EA5E9] mt-1 shrink-0" aria-hidden="true" />
                        <div>
                          <div className="font-ui text-base font-bold text-[#081B33]">{c.title}</div>
                          <p className="text-sm text-[#4A4650] mt-0.5">{c.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === 'faq' && (
                <div className="space-y-4">
                  <h3 className="font-display text-4xl font-bold text-[#081B33]">
                    Frequently Asked Questions
                  </h3>
                  <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                    {PARTNER_FAQS.map((item) => {
                      const open = openFaqId === item.id;
                      return (
                        <div key={item.id}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqId(open ? null : item.id)}
                            className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <span className="font-ui text-base font-bold text-[#081B33]">
                              {item.question}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 text-[#0066FF] shrink-0 transition-transform ${
                                open ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {open && (
                            <p className="pb-4 text-sm sm:text-base text-[#4A4650] leading-relaxed">
                              {item.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
