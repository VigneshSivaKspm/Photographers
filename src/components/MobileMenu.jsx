import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { PrimaryButton } from './PrimaryButton';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

const DIRECTORY_ITEMS = [
  { num: '01', label: 'Selected Work', href: '#selected-works', sectionId: 'selected-works', thumb: '/assets/images/hero/hero-dominant-portrait.jpg', alt: 'Fine-art studio portrait thumbnail' },
  { num: '02', label: 'Photography Services', href: '#services', sectionId: 'services', thumb: '/assets/images/weddings/south-indian-ceremony.jpg', alt: 'South Indian wedding ceremony thumbnail' },
  { num: '03', label: 'The Visual Archive', href: '#visual-archive', sectionId: 'visual-archive', thumb: '/assets/images/fashion/traditional-indian-fashion.jpg', alt: 'Fashion editorial thumbnail' },
  { num: '04', label: 'Cinematic Films', href: '#cinematic-films', sectionId: 'cinematic-films', thumb: '/assets/images/weddings/family-wedding-moment.jpg', alt: 'Wedding reception candid thumbnail' },
  { num: '05', label: 'Style Laboratory', href: '#style-laboratory', sectionId: 'style-laboratory', thumb: '/assets/images/products/luxury-watch.jpg', alt: 'Commercial product timepiece thumbnail' },
  { num: '06', label: 'The Frame Collection', href: '#complete-gallery', sectionId: 'complete-gallery', thumb: '/assets/images/hero/hero-bw-candid.jpg', alt: 'Monochrome portrait thumbnail' },
  { num: '07', label: "Photographer's Journal", href: '#journal', sectionId: 'journal', thumb: '/assets/images/albums/wm-album-open.jpg', alt: 'Photography book editorial thumbnail' },
  { num: '08', label: 'Packages & Contact', href: '#packages', sectionId: 'packages', thumb: '/assets/images/regional-inspiration/wm-ooty-tea-hills.jpg', alt: 'Ooty Nilgiris landscape thumbnail' },
];

export default function MobileMenu({ isOpen, onClose, activeSection }) {
  const closeRef = useRef(null);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="LEO Studios exhibition directory"
      className="fixed inset-0 z-50 bg-[#101010] text-[#EDEDEF] overflow-y-auto flex flex-col"
    >
      <div className="exhibition-container py-4 flex items-center justify-between border-b border-[#343437]">
        <BrandLogo showSubtitle={true} size="compact" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close exhibition directory"
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[2px] border border-[#343437] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] cursor-pointer"
        >
          <X size={22} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <div className="exhibition-container py-8 sm:py-12 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <nav aria-label="Exhibition directory links" className="lg:col-span-8 space-y-2">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FF6238] mb-5">
            EXHIBITION DIRECTORY / NAVIGATE
          </p>
          {DIRECTORY_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.num}
                href={item.href}
                onClick={onClose}
                className="group flex items-center justify-between gap-4 py-3 border-b border-[#343437]/70 hover:border-[#FF6238] transition-colors"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={`font-mono-tech text-xs ${
                      isActive ? 'text-[#FF6238]' : 'text-[#77777D] group-hover:text-[#FF6238]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span
                    className={`font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight transition-colors ${
                      isActive ? 'text-[#FF6238]' : 'text-[#EDEDEF] group-hover:text-[#FF6238]'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={item.thumb}
                    alt={item.alt}
                    className="hidden sm:block w-14 h-10 object-cover border border-[#343437]"
                  />
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.6}
                    className="text-[#AAAAB0] group-hover:text-[#FF6238] transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </nav>

        <div className="lg:col-span-4 bg-[#1B1B1D] border border-[#343437] p-6 space-y-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
            CONSULTATION PREVIEW
          </p>
          <p className="text-sm text-[#AAAAB0] leading-relaxed">
            Explore photography categories, visual aesthetics and illustrative session scopes in our frontend-only consultation preview.
          </p>
          <PrimaryButton href="#consultation" onClick={onClose} className="w-full">
            Discuss Your Project
          </PrimaryButton>
          <p className="font-mono-tech text-[11px] text-[#77777D] leading-relaxed pt-2 border-t border-[#343437]">
            Demonstration website only — no real booking or personal data collection.
          </p>
        </div>
      </div>
    </div>
  );
}
