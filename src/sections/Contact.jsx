import React from 'react';
import { BRAND_CONFIG } from '../config/brand';
import SectionHeading from '../components/SectionHeading';
import BrandLogo from '../components/BrandLogo';
import { PrimaryButton } from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import RegionalCoverageIllustration from '../components/RegionalCoverageIllustration';
import { getCanonicalImage } from '../data/gallery';

export default function Contact() {
  const studioImg = getCanonicalImage('studio-photographer');
  const lightingImg = getCanonicalImage('studio-lighting-rig');

  return (
    <section
      id="contact"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          theme="light"
          label="EXHIBITION 34 / CONNECT WITH THE STUDIO"
          title="EVERY GREAT IMAGE BEGINS WITH AN IDEA."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Studio Details & Placeholders */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#D6CCBB] p-6 sm:p-10 space-y-8">
            <BrandLogo variant="light" showSubtitle={true} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E2E2E3] text-sm">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20] mb-1">
                  SAMPLE STUDIO LOCATION
                </p>
                <p className="font-semibold text-[#202024]">{BRAND_CONFIG.businessName}</p>
                <p className="text-[#595960]">{BRAND_CONFIG.contact.location}</p>
                <p className="text-xs text-[#77777D] mt-1">{BRAND_CONFIG.contact.addressNote}</p>
              </div>

              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20] mb-1">
                  TELEPHONE (PLACEHOLDER)
                </p>
                <p className="font-mono-tech text-sm text-[#202024]">
                  {BRAND_CONFIG.contact.phone}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E2E3] text-xs">
              <div>
                <span className="font-mono-tech text-[10px] uppercase text-[#B83D20] block">
                  GENERAL ENQUIRY EMAIL
                </span>
                <span className="text-[#202024]">{BRAND_CONFIG.contact.generalEmail}</span>
              </div>
              <div>
                <span className="font-mono-tech text-[10px] uppercase text-[#B83D20] block">
                  WEDDING PHOTOGRAPHY
                </span>
                <span className="text-[#202024]">{BRAND_CONFIG.contact.weddingsEmail}</span>
              </div>
              <div>
                <span className="font-mono-tech text-[10px] uppercase text-[#B83D20] block">
                  COMMERCIAL PHOTOGRAPHY
                </span>
                <span className="text-[#202024]">{BRAND_CONFIG.contact.commercialEmail}</span>
              </div>
              <div>
                <span className="font-mono-tech text-[10px] uppercase text-[#B83D20] block">
                  PORTRAIT &amp; CREATIVE
                </span>
                <span className="text-[#202024]">{BRAND_CONFIG.contact.creativeEmail}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E2E3] space-y-2 text-xs text-[#595960]">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20]">
                SAMPLE STUDIO HOURS
              </p>
              <p className="text-sm text-[#202024]">{BRAND_CONFIG.contact.hours.weekdays}</p>
              <p>{BRAND_CONFIG.contact.hours.sunday}</p>
              <p className="text-[#77777D]">{BRAND_CONFIG.contact.hours.note}</p>
            </div>

            <div className="pt-4 border-t border-[#E2E2E3] space-y-3">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#595960]">
                SOCIAL MEDIA PLACEHOLDERS (NON-LINKED DEMO LABELS)
              </p>
              <div className="flex flex-wrap gap-2">
                {BRAND_CONFIG.socialPlaceholders.map((soc) => (
                  <span
                    key={soc.id}
                    title={soc.note}
                    className="px-3 py-1 bg-[#F8F7F3] border border-[#E2E2E3] font-mono-tech text-[11px] text-[#595960]"
                  >
                    {soc.label}
                  </span>
                ))}
              </div>
            </div>

            <PrimaryButton href="#consultation" variant="dark">
              Open Photography Consultation Preview
            </PrimaryButton>

            <DemoNotice theme="light">
              Placeholder telephone numbers, fictional .example addresses and demonstration social labels are non-functional and provided solely to illustrate studio layout.
            </DemoNotice>
          </div>

          {/* Right Panel: Studio Imagery & Conceptual Location Schematic */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <figure className="bg-[#FFFFFF] p-2.5 border border-[#D6CCBB]">
                <img
                  src={studioImg.src}
                  alt={studioImg.alt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="mt-2 font-mono-tech text-[10px] text-[#595960]">
                  STUDIO WORKSPACE CONCEPT
                </figcaption>
              </figure>
              <figure className="bg-[#FFFFFF] p-2.5 border border-[#D6CCBB]">
                <img
                  src={lightingImg.src}
                  alt={lightingImg.alt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="mt-2 font-mono-tech text-[10px] text-[#595960]">
                  LIGHTING ENVIRONMENT
                </figcaption>
              </figure>
            </div>
            <RegionalCoverageIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
