import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { STUDIO_CRAFT_STAGES } from '../data/laboratory';
import { getCanonicalImage } from '../data/gallery';

const CRAFT_PHOTOS = [
  { key: 'studio-camera-work', label: 'STAGE A — FIELD OBSERVATION' },
  { key: 'studio-lighting-rig', label: 'STAGE B — ILLUMINATION SETUP' },
  { key: 'studio-photographer', label: 'STAGE C — TABLETOP PRECISION' },
  { key: 'album-open', label: 'STAGE D — FINAL PRESENTATION' },
];

export default function StudioCraftsmanship() {
  return (
    <section
      id="studio-craft"
      className="exhibition-section bg-[#1B1B1D] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 19 / BEHIND THE IMAGE"
          title="WHAT YOU DON'T SEE IN THE FINAL FRAME."
        />

        {/* Documentary Contact Sheet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CRAFT_PHOTOS.map((cp, i) => {
            const img = getCanonicalImage(cp.key);
            return (
              <figure
                key={cp.key}
                data-aos="fade-up"
                data-aos-delay={i * 70}
                className="bg-[#101010] border border-[#343437] p-2.5"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#FF6238]">
                  {cp.label}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Eight Illustrative Creative Stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDIO_CRAFT_STAGES.map((stage) => (
            <div key={stage.id} className="p-5 bg-[#101010] border border-[#343437] space-y-2">
              <span className="font-mono-tech text-xs text-[#FF6238]">STAGE {stage.index}</span>
              <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{stage.title}</h3>
              <p className="text-xs sm:text-sm text-[#AAAAB0] leading-relaxed">{stage.caption}</p>
            </div>
          ))}
        </div>

        <DemoNotice>
          These illustrative creative stages outline general photographic process concepts and do not represent verified operating procedures at an operational LEO Studios facility.
        </DemoNotice>
      </div>
    </section>
  );
}
