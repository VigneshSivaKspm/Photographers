import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({
  showSubtitle = false,
  size = 'header',
  variant = 'dark',
  className = '',
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.logo.localPath);

  const heightClasses =
    size === 'footer'
      ? 'h-[36px] sm:h-[42px] lg:h-[48px]'
      : size === 'compact'
        ? 'h-[30px] sm:h-[34px] lg:h-[40px]'
        : 'h-[32px] sm:h-[38px] lg:h-[44px]';

  const textColor =
    variant === 'light' ? 'text-[#202024]' : 'text-[#EDEDEF]';
  const subtitleColor =
    variant === 'light' ? 'text-[#595960]' : 'text-[#AAAAB0]';

  const badgeSurface =
    variant === 'light'
      ? 'bg-[#202024]/[0.04] border-[#E2E2E3]'
      : 'bg-[#1B1B1D] border-[#343437]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-[2px] border px-1.5 py-1 ${badgeSurface}`}
      >
        <img
          src={imgSrc}
          alt={BRAND_CONFIG.logo.alt}
          onError={() => {
            if (imgSrc !== BRAND_CONFIG.logo.remoteUrl) {
              setImgSrc(BRAND_CONFIG.logo.remoteUrl);
            }
          }}
          className={`${heightClasses} w-auto object-contain select-none`}
          decoding="async"
        />
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-2xl font-bold tracking-[0.06em] uppercase ${textColor}`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showSubtitle && (
          <span
            className={`font-mono-tech text-[10px] sm:text-[11px] tracking-[0.12em] uppercase mt-1 ${subtitleColor}`}
          >
            {BRAND_CONFIG.shortDescriptor}
          </span>
        )}
      </div>
    </div>
  );
}
