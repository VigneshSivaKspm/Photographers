import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import LightingDiagram from '../components/LightingDiagram';
import DemoNotice from '../components/DemoNotice';
import { LIGHTING_STYLES } from '../data/laboratory';
import { getCanonicalImage } from '../data/gallery';

export default function LightingExplorer() {
  const [selectedLight, setSelectedLight] = useState(LIGHTING_STYLES[0]);
  const photo = getCanonicalImage(selectedLight.imageKey);

  return (
    <section
      id="lighting-explorer"
      className="exhibition-section bg-[#080808] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 17 / THE LANGUAGE OF LIGHT"
          title="LIGHT CHANGES EVERYTHING."
          description="Discover how different lighting atmospheres influence photographic mood, texture and visual storytelling."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 8 Lighting Style Tabs */}
          <div className="lg:col-span-4 space-y-2">
            {LIGHTING_STYLES.map((light) => {
              const active = selectedLight.id === light.id;
              return (
                <button
                  key={light.id}
                  type="button"
                  onClick={() => setSelectedLight(light)}
                  className={`w-full text-left px-4 py-3 border rounded-[2px] transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#1B1B1D] border-[#FF6238] text-[#EDEDEF]'
                      : 'bg-[#101010] border-[#343437] text-[#AAAAB0] hover:border-[#77777D] hover:text-[#EDEDEF]'
                  }`}
                >
                  <div>
                    <span className="font-mono-tech text-[10px] text-[#FF6238] block">
                      ATMOSPHERE {light.index}
                    </span>
                    <span className="font-display text-xl uppercase tracking-wide">
                      {light.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Representative Photo + Conceptual Diagram */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#1B1B1D] border border-[#343437] p-5 sm:p-7">
            <figure className="md:col-span-7 bg-[#080808] border border-[#343437]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={{ objectPosition: photo.focalPoint }}
                className="w-full aspect-[4/5] object-cover"
              />
              <figcaption className="p-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0]">
                REPRESENTATIVE ATMOSPHERE — {selectedLight.name}
              </figcaption>
            </figure>

            <div className="md:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238]">
                  {selectedLight.index} / {selectedLight.name}
                </span>
                <h3 className="font-display text-3xl uppercase text-[#EDEDEF]">
                  {selectedLight.name}
                </h3>
                <p className="text-sm text-[#EDEDEF] leading-relaxed">{selectedLight.summary}</p>
                <p className="text-xs sm:text-sm text-[#AAAAB0] leading-relaxed">
                  {selectedLight.explanation}
                </p>
              </div>

              <LightingDiagram mode={selectedLight.diagramMode} />

              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0] mb-2">
                  SUITABLE PHOTOGRAPHY CATEGORIES
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLight.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2.5 py-1 bg-[#101010] border border-[#343437] text-xs text-[#EDEDEF]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <DemoNotice>
          Conceptual diagrams depict general relative light directions only. No exact lighting setups, studio measurements or facility availability claims are represented.
        </DemoNotice>
      </div>
    </section>
  );
}
