import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import { PHOTOGRAPHY_PACKAGES } from '../data/albumsAndWorkflow';
import { getCanonicalImage } from '../data/gallery';
import { formatPriceINR } from '../utils/formatPrice';
import { BRAND_CONFIG } from '../config/brand';

export default function PhotographyPackages({ onApplyToConsultation }) {
  const featuredPkg = PHOTOGRAPHY_PACKAGES.find((p) => p.featured);
  const standardPackages = PHOTOGRAPHY_PACKAGES.filter((p) => !p.featured);

  return (
    <section
      id="packages"
      className="exhibition-section bg-[#F8F7F3] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          theme="light"
          label="EXHIBITION 23 / PHOTOGRAPHY EXPERIENCES"
          title="DIFFERENT STORIES. DIFFERENT FRAMES."
          description="Explore fictional photography package examples illustrating different session formats, creative scopes and photographic presentation possibilities."
        />

        {/* Promoted Feature: Package 07 — The Cinematic Celebration (without unsupported 'Most Popular' label) */}
        {featuredPkg && (
          <article
            data-aos="fade-up"
            className="grid grid-cols-1 lg:grid-cols-12 bg-[#101010] text-[#EDEDEF] border border-[#343437]"
          >
            <div className="lg:col-span-6 overflow-hidden">
              <img
                src={getCanonicalImage(featuredPkg.imageKey).src}
                alt={getCanonicalImage(featuredPkg.imageKey).alt}
                loading="lazy"
                className="w-full h-full min-h-[280px] max-h-[460px] object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
                    {featuredPkg.index} / COMBINED PHOTOGRAPHY &amp; FILM FORMAT
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-[#AAAAB0]">
                    ILLUSTRATIVE DEMO
                  </span>
                </div>
                <h3 className="font-display text-4xl sm:text-5xl uppercase text-[#EDEDEF] mt-2">
                  {featuredPkg.title}
                </h3>
                <div className="mt-4 pb-4 border-b border-[#343437] flex flex-wrap items-baseline gap-3">
                  <span className="type-package-price text-[#FF6238]">
                    {formatPriceINR(featuredPkg.price)}
                  </span>
                  <span className="font-mono-tech text-xs text-[#AAAAB0]">
                    Illustrative Starting Price
                  </span>
                </div>

                <ul className="mt-5 space-y-2 text-sm text-[#EDEDEF]">
                  {featuredPkg.scope.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#FF6238] mt-2 shrink-0" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-[#AAAAB0]">{featuredPkg.exclusionNote}</p>
              </div>

              <PrimaryButton
                href="#consultation"
                onClick={() => onApplyToConsultation?.({ pkg: featuredPkg.title })}
                variant="orange"
              >
                {featuredPkg.ctaLabel}
              </PrimaryButton>
            </div>
          </article>
        )}

        {/* Remaining Seven Package Directory Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standardPackages.map((pkg, idx) => {
            const img = getCanonicalImage(pkg.imageKey);
            const isBespoke = pkg.price === null;
            return (
              <article
                key={pkg.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className={`bg-[#FFFFFF] border border-[#E2E2E3] flex flex-col justify-between ${
                  isBespoke ? 'lg:col-span-3' : ''
                }`}
              >
                <div className={isBespoke ? 'grid grid-cols-1 lg:grid-cols-12' : ''}>
                  <div className={isBespoke ? 'lg:col-span-4 overflow-hidden' : 'aspect-[16/10] overflow-hidden'}>
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      style={{ objectPosition: img.focalPoint }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`p-6 space-y-4 ${isBespoke ? 'lg:col-span-8' : ''}`}>
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20]">
                        {pkg.index}
                      </span>
                      <h3 className="font-display text-3xl uppercase text-[#202024] mt-1">
                        {pkg.title}
                      </h3>
                      <div className="mt-3 pb-3 border-b border-[#E2E2E3]">
                        {isBespoke ? (
                          <p className="font-display text-2xl sm:text-3xl uppercase text-[#B83D20]">
                            Custom scope — no fixed sample price
                          </p>
                        ) : (
                          <div className="flex items-baseline gap-2.5">
                            <span className="type-package-price text-[#202024]">
                              {formatPriceINR(pkg.price)}
                            </span>
                            <span className="font-mono-tech text-[11px] text-[#595960]">
                              Illustrative Starting Price
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <ul className={`space-y-1.5 text-sm text-[#202024] ${isBespoke ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6' : ''}`}>
                      {pkg.scope.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-[#B83D20] mt-2 shrink-0" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 text-xs text-[#595960] space-y-1">
                      <p>
                        <strong className="text-[#202024]">Suitable for:</strong>{' '}
                        {pkg.suitableFor.join(' · ')}
                      </p>
                      <p>{pkg.exclusionNote}</p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <PrimaryButton
                    href="#consultation"
                    onClick={() => onApplyToConsultation?.({ pkg: pkg.title })}
                    variant="outlineLight"
                    className="w-full"
                  >
                    {pkg.ctaLabel}
                  </PrimaryButton>
                </div>
              </article>
            );
          })}
        </div>

        <DemoNotice theme="light">{BRAND_CONFIG.disclaimers.pricing}</DemoNotice>
      </div>
    </section>
  );
}
