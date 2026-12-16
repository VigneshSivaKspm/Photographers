import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export default function AccessibleDialog({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-4xl',
}) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      setTimeout(() => closeButtonRef.current?.focus(), 20);
    } else if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#080808]/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leo-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-[#1B1B1D] border border-[#343437] rounded-[4px] text-[#EDEDEF] shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5 bg-[#1B1B1D]/95 border-b border-[#343437]">
          <div>
            {subtitle && (
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238] mb-1">
                {subtitle}
              </p>
            )}
            <h3
              id="leo-dialog-title"
              className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-wide text-[#EDEDEF]"
            >
              {title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[2px] border border-[#343437] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] transition-colors cursor-pointer shrink-0"
          >
            <X size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
        <div className="p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
