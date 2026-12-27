import { useState } from 'react';
import { Dumbbell, Menu, X } from 'lucide-react';
import { GYM_INFO, NAV_LINKS, PassOption } from '../data/gymData';

interface HeaderProps {
  activeSection: string;
  onOpenPassModal: (selection: PassOption) => void;
}

export function Header({ activeSection, onOpenPassModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-dim/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Mark */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-2 rounded-sm shrink-0"
        >
          <div className="w-10 h-10 rounded-sm bg-primary-container flex items-center justify-center text-on-primary-container transition-transform duration-state-change group-hover:scale-[1.03]">
            <Dumbbell className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-lg text-on-surface uppercase tracking-tight leading-none whitespace-nowrap">
              {GYM_INFO.shortName}
            </span>
            <span className="font-mono text-label-sm text-secondary uppercase tracking-widest whitespace-nowrap mt-0.5">
              {GYM_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-4 rounded-sm ${
                  isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-secondary"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary Nav CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenPassModal('Free Day Pass');
            }}
            className="inline-flex items-center justify-center min-h-[40px] md:min-h-[42px] px-3.5 md:px-gutter-lg py-2.5 rounded-sm bg-primary-container text-on-primary-container font-label text-label-lg uppercase tracking-normal md:tracking-wider whitespace-nowrap shrink-0 hover:bg-error-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-2 active:scale-[0.98] transition-all duration-state-change ease-state-change cursor-pointer"
          >
            Free Day Pass
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface-container border border-outline-variant text-on-surface hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-surface-container-low border-t border-outline-variant px-gutter-md py-gutter-md flex flex-col gap-1 animate-backdrop-enter"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={handleNavClick}
                className={`px-3 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ${
                  isActive
                    ? 'bg-surface-container-high text-secondary'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
