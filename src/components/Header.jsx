import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import { PrimaryButton } from './PrimaryButton';

export default function Header({
  activeSection,
  onSelectPortfolioFilter,
  onOpenServiceById,
  onOpenMobileMenu,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full bg-[#101010]/95 backdrop-blur-md border-b border-[#B8B9BC]/20 transition-all duration-300 ${
        scrolled ? 'py-2.5' : 'py-3.5 sm:py-4'
      }`}
    >
      <div className="exhibition-container flex items-center justify-between gap-4">
        <a
          href="#hero"
          aria-label="LEO Studios — Return to top"
          className="inline-flex items-center focus-visible:outline-[#FF6238]"
        >
          <BrandLogo showSubtitle={true} size={scrolled ? 'compact' : 'header'} />
        </a>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {BRAND_CONFIG.navigation.primary.map((item) => {
            const isActive =
              (item.id === 'work' && activeSection === 'visual-archive') ||
              (item.id === 'services' && activeSection === 'services') ||
              (item.id === 'studio' && activeSection === 'manifesto') ||
              (item.id === 'films' && activeSection === 'cinematic-films') ||
              (item.id === 'journal' && activeSection === 'journal');

            if (!item.hasDropdown) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 text-sm font-medium tracking-[0.04em] transition-colors ${
                    isActive
                      ? 'text-[#EDEDEF]'
                      : 'text-[#AAAAB0] hover:text-[#EDEDEF]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#FF6238] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            }

            const dropdownItems =
              item.id === 'work'
                ? BRAND_CONFIG.navigation.workDropdown
                : BRAND_CONFIG.navigation.servicesDropdown;

            const isOpen = openDropdown === item.id;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                  className={`relative inline-flex items-center gap-1.5 py-2 text-sm font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                    isActive || isOpen
                      ? 'text-[#EDEDEF]'
                      : 'text-[#AAAAB0] hover:text-[#EDEDEF]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={1.7}
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#FF6238]' : ''}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#FF6238] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full pt-2 w-64 z-50"
                  >
                    <div className="bg-[#1B1B1D] border border-[#343437] rounded-[2px] py-2 shadow-2xl">
                      <p className="px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238] border-b border-[#343437]/70 mb-1">
                        {item.id === 'work' ? 'Exhibition Disciplines' : 'Service Concepts'}
                      </p>
                      {dropdownItems.map((sub) => (
                        <a
                          key={sub.label}
                          role="menuitem"
                          href={sub.href}
                          onClick={() => {
                            setOpenDropdown(null);
                            if (sub.filter && onSelectPortfolioFilter) {
                              onSelectPortfolioFilter(sub.filter);
                            }
                            if (sub.serviceId && onOpenServiceById) {
                              onOpenServiceById(sub.serviceId);
                            }
                          }}
                          className="block px-4 py-2 text-sm text-[#EDEDEF] hover:bg-[#29292D] hover:text-[#FF6238] transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <PrimaryButton
            href="#consultation"
            variant="orange"
            className="hidden sm:inline-flex min-h-[42px] px-4 sm:px-5 text-xs sm:text-sm"
          >
            Discuss Your Project
          </PrimaryButton>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open exhibition directory menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center gap-2 px-3 rounded-[2px] border border-[#343437] bg-[#1B1B1D] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] transition-colors cursor-pointer"
          >
            <Menu size={19} strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden xl:inline font-mono-tech text-[11px] uppercase tracking-[0.14em]">
              Index
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
