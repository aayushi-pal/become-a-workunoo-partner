import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ModalKind } from './LandingModals';
import { OdooLogoWordmark } from './OdooStickers';

interface NavbarProps {
  onOpenModal: (kind: ModalKind) => void;
  activeNav?: 'become-a-partner' | 'dashboard';
}

export default function Navbar({
  onOpenModal,
  activeNav = 'become-a-partner',
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Left: Official Workunoo logo */}
        <a
          href="#"
          aria-label="Workunoo Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066FF] rounded"
        >
          <OdooLogoWordmark className="h-11 sm:h-13 w-auto" />
        </a>

        {/* Center: Become a partner · Partner Dashboard */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[16px] lg:text-[17px] font-medium"
        >
          <button
            type="button"
            onClick={() => onOpenModal('levels')}
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066FF] rounded ${
              activeNav === 'become-a-partner'
                ? 'text-[#0066FF] font-semibold'
                : 'text-[#081B33] hover:text-[#0066FF]'
            }`}
          >
            Become a partner
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('dashboard')}
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066FF] rounded ${
              activeNav === 'dashboard'
                ? 'text-[#0066FF] font-semibold'
                : 'text-[#081B33] hover:text-[#0066FF]'
            }`}
          >
            Partner Dashboard
          </button>
        </nav>

        {/* Right: Sign in + Try it free */}
        <div className="flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('signin')}
            className="hidden sm:inline-flex text-[16px] font-medium text-[#081B33] hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066FF] rounded"
          >
            Sign in
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('apply')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[15px] font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-[6px] shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            Try it free
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#081B33] hover:bg-[#EFF6FF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('levels');
              }}
              className="text-left px-3 py-2.5 text-base font-semibold text-[#0066FF] bg-[#EFF6FF] rounded-md cursor-pointer"
            >
              Become a partner
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('dashboard');
              }}
              className="text-left px-3 py-2.5 text-base font-medium text-[#081B33] hover:bg-[#EFF6FF] hover:text-[#0066FF] rounded-md cursor-pointer"
            >
              Partner Dashboard
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('signin');
              }}
              className="text-left px-3 py-2.5 text-base font-medium text-[#081B33] hover:bg-[#EFF6FF] hover:text-[#0066FF] rounded-md cursor-pointer"
            >
              Sign in
            </button>
          </nav>
          <div className="pt-2 border-t border-neutral-100">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('apply');
              }}
              className="w-full py-3 px-4 text-base font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-[6px] transition-colors cursor-pointer"
            >
              Try it free
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
