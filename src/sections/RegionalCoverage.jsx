import React from 'react';
import { MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import RegionalCoverageIllustration from '../components/RegionalCoverageIllustration';
import DemoNotice from '../components/DemoNotice';
import {
  COVERAGE_REGIONAL,
  COVERAGE_TAMIL_NADU,
  REGIONAL_NOTICE,
} from '../data/teamAndEditorial';
import { getCanonicalImage } from '../data/gallery';

export default function RegionalCoverage() {
  const ooty = getCanonicalImage('region-ooty-club');
  const kodai = getCanonicalImage('region-kodaikanal');
  const mahab = getCanonicalImage('region-mahabalipuram');

  return (
    <section
      id="regional-coverage"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          theme="light"
          label="EXHIBITION 27 / STORIES FROM DIFFERENT PLACES"
          title="WHEREVER THE STORY UNFOLDS."
        />

        {/* Landscape Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { img: ooty, label: 'NILGIRIS & OOTY HIGHLANDS' },
            { img: kodai, label: 'KODAIKANAL MIST HORIZONS' },
            { img: mahab, label: 'MAHABALIPURAM COASTAL HERITAGE' },
          ].map((loc, i) => (
            <figure
              key={loc.label}
              data-aos="fade-up"
              data-aos-delay={i * 70}
              className="bg-[#FFFFFF] p-2.5 border border-[#D6CCBB]"
            >
              <img
                src={loc.img.src}
                alt={loc.img.alt}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#B83D20]">
                {loc.label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Readable Location Directory + Conceptual Schematic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-8 bg-[#FFFFFF] p-6 sm:p-8 border border-[#D6CCBB]">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B83D20] mb-4">
                ILLUSTRATIVE TAMIL NADU PHOTOGRAPHY LOCATIONS ({COVERAGE_TAMIL_NADU.length})
              </p>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                {COVERAGE_TAMIL_NADU.map((city) => (
                  <li key={city} className="inline-flex items-center gap-2 text-[#202024]">
                    <MapPin size={13} className="text-[#B83D20] shrink-0" aria-hidden="true" />
                    <span>{city}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#E2E2E3]">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#595960] mb-4">
                ADDITIONAL ILLUSTRATIVE REGIONAL INSPIRATIONS ({COVERAGE_REGIONAL.length})
              </p>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                {COVERAGE_REGIONAL.map((city) => (
                  <li key={city} className="inline-flex items-center gap-2 text-[#595960]">
                    <span className="w-1.5 h-1.5 bg-[#77777D]" aria-hidden="true" />
                    <span>{city}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <RegionalCoverageIllustration />
          </div>
        </div>

        <DemoNotice theme="light">{REGIONAL_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
