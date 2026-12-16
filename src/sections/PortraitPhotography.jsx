import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { PORTRAIT_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

const PORTRAIT_PLATES = [
  { key: 'hero-dominant-portrait', label: 'FINE-ART COLOUR STUDY', mono: false },
  { key: 'hero-bw-candid', label: 'MONOCHROME CANDID', mono: true },
  { key: 'portrait-corporate', label: 'EXECUTIVE ENVIRONMENTAL', mono: false },
  { key: 'portrait-artist', label: 'CREATIVE ARTIST STUDY', mono: true },
];

export default function PortraitPhotography() {
  return (
    <section
      id="portrait-photography"
      className="exhibition-section bg-[#080808] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 08 / THE HUMAN FRAME"
          title="MORE THAN A FACE."
          description="Explore portrait photography concepts focused on expression, character, individuality and professionally presented personal identity."
        />

        {/* Large Vertical Portrait Sequence (Alternating Colour & Monochrome) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PORTRAIT_PLATES.map((plate, idx) => {
            const img = getCanonicalImage(plate.key);
            return (
              <figure
                key={plate.key}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="bg-[#1B1B1D] border border-[#343437] overflow-hidden"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  style={{ objectPosition: img.focalPoint }}
                  className={`w-full aspect-[3/4] object-cover ${
                    plate.mono ? 'grayscale contrast-115' : ''
                  }`}
                />
                <figcaption className="p-3.5 border-t border-[#343437] flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-[#FF6238]">0{idx + 1}</span>
                  <span className="text-[#AAAAB0]">{plate.label}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Eight Portrait Concepts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PORTRAIT_CONCEPTS.map((p) => (
            <div key={p.id} className="p-5 bg-[#1B1B1D] border border-[#343437] space-y-2">
              <span className="font-mono-tech text-[11px] text-[#FF6238]">{p.index}</span>
              <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{p.title}</h3>
              <p className="text-xs sm:text-sm text-[#AAAAB0] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
