import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { MANIFESTO_DATA } from '../data/studioValues';
import { getCanonicalImage } from '../data/gallery';

export default function StudioManifesto() {
  const mainImg = getCanonicalImage('studio-camera-work');
  const detailImg = getCanonicalImage('album-open');
  const docImg = getCanonicalImage('hero-bw-candid');

  return (
    <section
      id="manifesto"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              theme="light"
              label={MANIFESTO_DATA.label}
              title={MANIFESTO_DATA.heading}
            />
            <div className="space-y-4 text-[15px] sm:text-[17px] text-[#202024]/90 leading-relaxed max-w-[64ch]">
              {MANIFESTO_DATA.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <blockquote className="py-6 border-y border-[#D6CCBB] space-y-3">
              <p className="type-editorial-quote italic text-[#202024]">
                &ldquo;{MANIFESTO_DATA.editorialStatement}&rdquo;
              </p>
              <p lang="ta" className="font-tamil text-base sm:text-lg text-[#B83D20] font-medium">
                &ldquo;{MANIFESTO_DATA.tamilStatement}&rdquo;
              </p>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-5 bg-[#FFFFFF] border border-[#D6CCBB]">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20] block mb-2">
                  OUR MISSION
                </span>
                <p className="text-sm text-[#595960] leading-relaxed">{MANIFESTO_DATA.mission}</p>
              </div>
              <div className="p-5 bg-[#FFFFFF] border border-[#D6CCBB]">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20] block mb-2">
                  OUR VISION
                </span>
                <p className="text-sm text-[#595960] leading-relaxed">{MANIFESTO_DATA.vision}</p>
              </div>
            </div>
          </div>

          {/* Editorial Spread Photographs with Print Borders */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-4">
            <figure
              data-aos="fade-up"
              className="col-span-12 p-3 bg-[#FFFFFF] border border-[#D6CCBB] shadow-xs"
            >
              <img
                src={mainImg.src}
                alt={mainImg.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#595960]">
                PLATE 01 — OBSERVATIONAL FIELD PRACTICE
              </figcaption>
            </figure>
            <figure
              data-aos="fade-up"
              data-aos-delay="80"
              className="col-span-6 p-2.5 bg-[#FFFFFF] border border-[#D6CCBB]"
            >
              <img
                src={detailImg.src}
                alt={detailImg.alt}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
              <figcaption className="mt-1.5 font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#595960]">
                PLATE 02 — ARCHIVAL CRAFT
              </figcaption>
            </figure>
            <figure
              data-aos="fade-up"
              data-aos-delay="120"
              className="col-span-6 p-2.5 bg-[#FFFFFF] border border-[#D6CCBB]"
            >
              <img
                src={docImg.src}
                alt={docImg.alt}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
              <figcaption className="mt-1.5 font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#595960]">
                PLATE 03 — HUMAN EXPRESSION
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Eight Studio Values */}
        <div className="pt-8 border-t border-[#D6CCBB]">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B83D20] mb-6">
            EIGHT STUDIO VALUES
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MANIFESTO_DATA.values.map((val) => (
              <div
                key={val.id}
                className="p-5 bg-[#FFFFFF] border border-[#D6CCBB] flex flex-col justify-between"
              >
                <span className="font-mono-tech text-xs text-[#B83D20]">{val.index}</span>
                <div className="mt-3">
                  <h3 className="font-display text-2xl uppercase text-[#202024]">{val.title}</h3>
                  <p className="text-xs sm:text-sm text-[#595960] mt-1.5 leading-relaxed">
                    {val.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
