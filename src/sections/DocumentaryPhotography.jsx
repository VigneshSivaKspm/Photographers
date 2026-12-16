import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { DOCUMENTARY_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

const CONTACT_FRAMES = [
  { key: 'documentary-festival', code: '35MM / 01', caption: 'Cultural celebration movement' },
  { key: 'hero-bw-candid', code: '35MM / 02', caption: 'Candid monochrome street light' },
  { key: 'portrait-artist', code: '35MM / 03', caption: 'Classical performance immersion' },
  { key: 'documentary-madurai', code: '35MM / 04', caption: 'Heritage architectural light' },
];

export default function DocumentaryPhotography() {
  return (
    <section
      id="documentary-photography"
      className="exhibition-section bg-[#1B1B1D] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 15 / LIFE IN MOTION"
          title="REAL MOMENTS. REAL HUMAN STORIES."
        />

        {/* Contact-Sheet Strip */}
        <div className="contact-sheet-strip p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#AAAAB0]">
            <span>CONTACT SHEET SEQUENCE / OBSERVATIONAL SERIES</span>
            <span className="text-[#FF6238]">LEO ARCHIVE FILM STRIP</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_FRAMES.map((frame, i) => {
              const img = getCanonicalImage(frame.key);
              return (
                <figure
                  key={frame.code}
                  data-aos="fade-up"
                  data-aos-delay={i * 70}
                  className="bg-[#101010] border border-[#343437] p-2.5"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className={`w-full aspect-[4/5] object-cover ${i === 1 ? 'grayscale' : ''}`}
                  />
                  <figcaption className="mt-2.5 flex items-center justify-between gap-2 font-mono-tech text-[10px] text-[#AAAAB0]">
                    <span className="text-[#FF6238]">{frame.code}</span>
                    <span className="truncate">{frame.caption}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Eight Documentary & Event Concepts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DOCUMENTARY_CONCEPTS.map((dc) => (
            <div key={dc.id} className="p-5 bg-[#101010] border border-[#343437] space-y-2">
              <span className="font-mono-tech text-[10px] text-[#FF6238]">{dc.frame}</span>
              <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{dc.title}</h3>
              <p className="text-xs sm:text-sm text-[#AAAAB0]">{dc.note}</p>
            </div>
          ))}
        </div>

        <DemoNotice>
          Photographed public cultural scenes are illustrative aesthetic concepts and are not represented as verified LEO Studios assignments or documentary profiles of private individuals.
        </DemoNotice>
      </div>
    </section>
  );
}
