import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { ARCHITECTURE_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

const ARCHITECTURAL_PLATES = [
  { key: 'hero-architecture', label: 'SPACE / NATURAL DAYLIGHT LIVING', span: 'lg:col-span-8', ratio: 'aspect-[16/9]' },
  { key: 'arch-detail', label: 'GEOMETRY / MONOCHROME STAIRCASE', span: 'lg:col-span-4', ratio: 'aspect-[4/3] lg:aspect-auto lg:h-full' },
  { key: 'arch-concrete', label: 'PERSPECTIVE / MATERIAL & STONE', span: 'lg:col-span-6', ratio: 'aspect-[16/10]' },
  { key: 'arch-room', label: 'FORM / INTERIOR PROPORTION', span: 'lg:col-span-6', ratio: 'aspect-[16/10]' },
];

export default function ArchitecturePhotography() {
  return (
    <section
      id="architecture-photography"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="EXHIBITION 13 / LIGHT, SPACE & GEOMETRY"
            title="SEE THE SPACE DIFFERENTLY."
          />
          <div className="flex flex-wrap gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#AAAAB0]">
            {['Light', 'Form', 'Material', 'Perspective', 'Space', 'Geometry'].map((tag) => (
              <span key={tag} className="px-2.5 py-1 bg-[#1B1B1D] border border-[#343437]">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Architectural Grid Exhibition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {ARCHITECTURAL_PLATES.map((plate, idx) => {
            const img = getCanonicalImage(plate.key);
            return (
              <figure
                key={plate.key}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className={`${plate.span} bg-[#1B1B1D] border border-[#343437] flex flex-col`}
              >
                <div className={`overflow-hidden ${plate.ratio}`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-3.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0] border-t border-[#343437]">
                  {plate.label}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Eight Architecture Concepts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ARCHITECTURE_CONCEPTS.map((ac, i) => (
            <div
              key={ac.id}
              className="p-5 bg-[#1B1B1D] border border-[#343437] flex items-center justify-between gap-3"
            >
              <div>
                <span className="font-mono-tech text-[10px] text-[#FF6238]">0{i + 1}</span>
                <h3 className="font-display text-2xl uppercase text-[#EDEDEF] mt-0.5">
                  {ac.title}
                </h3>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] px-2 py-1 border border-[#343437] text-[#AAAAB0]">
                {ac.theme}
              </span>
            </div>
          ))}
        </div>

        <DemoNotice>
          Photographed properties are representative architectural imagery and do not indicate completed LEO Studios commissions or architectural structural specs.
        </DemoNotice>
      </div>
    </section>
  );
}
