import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { EQUIPMENT_CONCEPTS } from '../data/laboratory';
import { getCanonicalImage } from '../data/gallery';

export default function EquipmentAndStudio() {
  const studioMain = getCanonicalImage('studio-photographer');
  const lightingRig = getCanonicalImage('studio-lighting-rig');

  return (
    <section
      id="equipment-studio"
      className="exhibition-section bg-[#080808] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 20 / THE CREATIVE ENVIRONMENT"
          title="THE RIGHT TOOLS SERVE THE STORY."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <figure className="bg-[#1B1B1D] border border-[#343437] p-2.5">
              <img
                src={studioMain.src}
                alt={studioMain.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover grayscale contrast-110"
              />
              <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0]">
                TABLETOP &amp; SET ENVIRONMENT CONCEPT
              </figcaption>
            </figure>
            <figure className="bg-[#1B1B1D] border border-[#343437] p-2.5">
              <img
                src={lightingRig.src}
                alt={lightingRig.alt}
                loading="lazy"
                className="w-full aspect-[16/9] object-cover grayscale contrast-110"
              />
              <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0]">
                CONTROLLED LIGHTING RIG CONCEPT
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EQUIPMENT_CONCEPTS.map((eq, idx) => (
              <div
                key={eq.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
                className="p-5 bg-[#1B1B1D] border border-[#343437] space-y-2"
              >
                <span className="font-mono-tech text-[11px] text-[#FF6238]">{eq.index}</span>
                <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{eq.title}</h3>
                <p className="text-xs sm:text-sm text-[#AAAAB0] leading-relaxed">
                  {eq.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <DemoNotice>
          The equipment and studio facilities displayed are representative photography environment concepts. No actual equipment inventory, studio availability or operational capability is verified.
        </DemoNotice>
      </div>
    </section>
  );
}
