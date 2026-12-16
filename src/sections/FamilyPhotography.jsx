import React from 'react';
import { ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import { FAMILY_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

export default function FamilyPhotography() {
  const mainFamily = getCanonicalImage('family-livingroom');
  const matPortrait = getCanonicalImage('family-maternity');

  return (
    <section
      id="family-photography"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              theme="light"
              label="EXHIBITION 09 / THE MOMENTS THAT MATTER"
              title={"LITTLE MOMENTS.\nLIFETIME MEMORIES."}
              description="Warm natural-daylight concepts celebrating maternity milestones, respectful newborn lifestyle storytelling and multi-generational family connection."
            />

            <div className="p-5 bg-[#FFFFFF] border border-[#D6CCBB] flex items-start gap-3.5">
              <ShieldCheck size={20} className="text-[#B83D20] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5 text-xs sm:text-sm text-[#595960] leading-relaxed">
                <p className="font-semibold text-[#202024]">
                  Respectful Newborn &amp; Family Photography Standards
                </p>
                <p>
                  Actual newborn, maternity and child sessions require appropriate professional handling, parental or guardian consent, calm temperature-safe environments and suitable safety arrangements. This demonstration avoids unsupported newborn posing or unverified prop claims.
                </p>
              </div>
            </div>

            <PrimaryButton href="#consultation" variant="dark">
              Explore Family Photography Concepts
            </PrimaryButton>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <figure
              data-aos="fade-up"
              className="col-span-7 p-2.5 bg-[#FFFFFF] border border-[#D6CCBB]"
            >
              <img
                src={mainFamily.src}
                alt={mainFamily.alt}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
              <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#595960]">
                MULTI-GENERATIONAL WARMTH
              </figcaption>
            </figure>
            <figure
              data-aos="fade-up"
              data-aos-delay="80"
              className="col-span-5 p-2.5 bg-[#FFFFFF] border border-[#D6CCBB] self-end"
            >
              <img
                src={matPortrait.src}
                alt={matPortrait.alt}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
              <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#595960]">
                NATURAL WINDOW LIGHT
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Eight Concepts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FAMILY_CONCEPTS.map((fc) => (
            <div key={fc.id} className="p-5 bg-[#FFFFFF] border border-[#D6CCBB] space-y-2">
              <span className="font-mono-tech text-[11px] text-[#B83D20]">{fc.index}</span>
              <h3 className="font-display text-2xl uppercase text-[#202024]">{fc.title}</h3>
              <p className="text-xs sm:text-sm text-[#595960]">{fc.note}</p>
            </div>
          ))}
        </div>

        <DemoNotice theme="light">
          Photographed individuals are not associated with invented family profiles, and private family albums are never displayed without explicit permission.
        </DemoNotice>
      </div>
    </section>
  );
}
