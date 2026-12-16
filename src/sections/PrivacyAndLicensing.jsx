import React from 'react';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { PRIVACY_INFORMATION_AREAS, PRIVACY_NOTICE } from '../data/teamAndEditorial';

export default function PrivacyAndLicensing() {
  return (
    <section
      id="privacy-licensing"
      className="exhibition-section bg-[#F8F7F3] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="light"
            label="EXHIBITION 26 / RESPECT FOR EVERY FRAME"
            title="BEAUTIFUL IMAGES. THOUGHTFUL RESPONSIBILITIES."
            description="Professional photography involves more than image creation. Customers and photographers should establish clear expectations about privacy, permissions, editing, publication and image usage."
          />
          <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#FFFFFF] border border-[#E2E2E3] self-start lg:self-end">
            <ShieldCheck size={18} className="text-[#B83D20]" aria-hidden="true" />
            <LockKeyhole size={18} className="text-[#202024]" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#595960]">
              CONSENT &amp; RIGHTS AWARENESS
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E2E2E3] border border-[#E2E2E3]">
          {PRIVACY_INFORMATION_AREAS.map((area) => (
            <div
              key={area.index}
              data-aos="fade-up"
              className="bg-[#FFFFFF] p-6 sm:p-7 flex items-start gap-4"
            >
              <span className="font-mono-tech text-xs text-[#B83D20] shrink-0 mt-1">
                {area.index}
              </span>
              <div>
                <h3 className="font-display text-2xl uppercase text-[#202024]">{area.title}</h3>
                <p className="text-sm text-[#595960] mt-1.5 leading-relaxed">{area.text}</p>
              </div>
            </div>
          ))}
        </div>

        <DemoNotice theme="light">{PRIVACY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
