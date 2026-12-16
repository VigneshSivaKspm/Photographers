import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useGalleryNavigation } from '../hooks/useGalleryNavigation';
import DemoNotice from './DemoNotice';
import { BRAND_CONFIG } from '../config/brand';

export default function GalleryLightbox({
  items,
  isOpen,
  currentIndex,
  onChangeIndex,
  onClose,
}) {
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);

  useBodyScrollLock(isOpen);

  const { handlePrev, handleNext } = useGalleryNavigation({
    isOpen,
    itemCount: items.length,
    currentIndex,
    onChangeIndex,
    onClose,
  });

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      setTimeout(() => closeRef.current?.focus(), 20);
    } else if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen || !items.length) return null;

  const activeItem = items[currentIndex] || items[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photography lightbox: ${activeItem.title}`}
      className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#343437] pb-3">
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-mono-tech text-xs text-[#FF6238] shrink-0">
            {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#AAAAB0] truncate">
            {activeItem.discipline || activeItem.category}
          </span>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photograph lightbox"
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[2px] border border-[#343437] bg-[#1B1B1D] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] cursor-pointer"
        >
          <X size={20} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {/* Main Frame + Prev/Next */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous photograph"
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[2px] border border-[#343437] bg-[#101010]/85 text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] cursor-pointer mr-2 sm:mr-4 shrink-0"
        >
          <ChevronLeft size={22} strokeWidth={1.6} aria-hidden="true" />
        </button>

        <figure className="max-h-[68vh] max-w-4xl flex flex-col items-center justify-center min-w-0">
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className="max-h-[62vh] w-auto max-w-full object-contain border border-[#343437] bg-[#101010]"
          />
          <figcaption className="mt-3 text-center">
            <p className="font-display text-xl sm:text-2xl uppercase text-[#EDEDEF] tracking-wide">
              {activeItem.title}
            </p>
            {activeItem.caption && (
              <p className="text-xs sm:text-sm text-[#AAAAB0] mt-1">{activeItem.caption}</p>
            )}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next photograph"
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[2px] border border-[#343437] bg-[#101010]/85 text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] cursor-pointer ml-2 sm:ml-4 shrink-0"
        >
          <ChevronRight size={22} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {/* Representative Imagery Notice */}
      <div className="max-w-3xl mx-auto w-full">
        <DemoNotice>{BRAND_CONFIG.disclaimers.imageNotice}</DemoNotice>
      </div>
    </div>
  );
}
