import { ChevronDown, Github, Globe, Instagram, Linkedin, MessageCircle, Phone } from 'lucide-react';
import type { ModalKind } from './LandingModals';

interface FooterSectionProps {
  onOpenModal: (kind: ModalKind) => void;
}

export default function FooterSection({ onOpenModal }: FooterSectionProps) {
  return (
    <footer className="bg-[#07162B] text-[#B0C4DE] text-[15px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14">
        {/* Top Centered Official Workunoo Logo */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-white px-6 py-3 rounded-2xl shadow-md">
            <img
              src="/assets/aistudio/Workunoo_logo_with_tagline_removed_6e48ae4a.png"
              alt="Workunoo"
              className="h-12 w-auto object-contain select-none"
            />
          </div>
        </div>

        {/* Multi-column Links + Brand Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Left Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Candidates + Talent Tools */}
            <div className="space-y-6">
              <div>
                <h3 className="font-ui font-semibold text-white text-base mb-3.5">For Candidates</h3>
                <ul className="space-y-1.5">
                  <li>
                    <a href="#benefits" className="hover:text-white transition-colors">
                      Verified Profiles
                    </a>
                  </li>
                  <li>
                    <a href="#role" className="hover:text-white transition-colors">
                      Job Radar
                    </a>
                  </li>
                  <li>
                    <a href="#roadmap" className="hover:text-white transition-colors">
                      AI Interview Practice
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-ui font-semibold text-white text-base mb-3.5">Career Tools</h3>
                <ul className="space-y-1.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenModal('apply')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      ATS Score Checker
                    </button>
                  </li>
                  <li>
                    <a href="#levels" className="hover:text-white transition-colors">
                      Resume Coach
                    </a>
                  </li>
                  <li>
                    <a href="#levels" className="hover:text-white transition-colors">
                      Skill Assessments
                    </a>
                  </li>
                  <li>
                    <a href="#levels" className="hover:text-white transition-colors">
                      Portfolio Builder
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 2: Employers & Services */}
            <div>
              <h3 className="font-ui font-semibold text-white text-base mb-3.5">For Employers</h3>
              <ul className="space-y-1.5">
                <li>
                  <a href="#role" className="hover:text-white transition-colors">
                    Smart Candidate Match
                  </a>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('benefits')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    AI Screening Interviews
                  </button>
                </li>
                <li>
                  <a href="#role" className="hover:text-white transition-colors">
                    Plain-English Search
                  </a>
                </li>
                <li>
                  <a href="#role" className="hover:text-white transition-colors">
                    Company Showcase
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('commitments')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Safer Verified Hiring
                  </button>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('apply')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Two-Way Reviews
                  </button>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('dashboard')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Find a Partner
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('apply')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Become a Partner
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: About us */}
            <div>
              <h3 className="font-ui font-semibold text-white text-base mb-3.5">About us</h3>
              <ul className="space-y-1.5">
                <li>
                  <a href="#benefits" className="hover:text-white transition-colors">
                    Workunoo Pvt. Ltd.
                  </a>
                </li>
                <li>
                  <a href="#commitments" className="hover:text-white transition-colors">
                    Brand Assets
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('apply')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact us
                  </button>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li className="pt-2">
                  <a href="#benefits" className="hover:text-white transition-colors">
                    Hiring Fairs
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-white transition-colors">
                    Workunoo Academy
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#role" className="hover:text-white transition-colors">
                    Employers
                  </a>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('commitments')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Legal &bull; Privacy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('commitments')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Trust &amp; Security
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Language Selector + Workunoo Description + Social Icons */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-white text-sm font-medium pb-3 border-b border-white/15 w-full max-w-xs">
              <Globe className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              <span>English</span>
              <ChevronDown className="w-4 h-4 ml-auto text-[#8E929B]" aria-hidden="true" />
            </div>

            <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-[#9CA0AA]">
              <p>
                Workunoo is an AI-powered hiring and professional trust platform connecting verified
                candidates with employers through Smart Match, AI screening interviews, ATS
                coaching, and proctored skill assessments.
              </p>
              <p>
                Workunoo&apos;s mission is to make hiring safer, faster, and transparent with
                verified profiles and two-way workplace trust.
              </p>
            </div>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-5 text-[#B4B8C2]">
              <a
                href="#roadmap"
                aria-label="Workunoo Community"
                className="hover:text-white transition-colors font-bold text-base"
              >
                f
              </a>
              <a
                href="#roadmap"
                aria-label="Workunoo on X"
                className="hover:text-white transition-colors font-bold text-base"
              >
                𝕏
              </a>
              <a href="#roadmap" aria-label="Workunoo on LinkedIn" className="hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#levels" aria-label="Workunoo on GitHub" className="hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#benefits" aria-label="Workunoo on Instagram" className="hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <button
                type="button"
                aria-label="Contact Workunoo"
                onClick={() => onOpenModal('apply')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                <Phone className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Chat with Workunoo"
                onClick={() => onOpenModal('apply')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#040F1F] py-4.5 text-center text-[13.5px] text-[#94A3B8]">
        Website made with <span className="font-bold text-[#00C2FF] tracking-tight">workunoo</span>
      </div>
    </footer>
  );
}
