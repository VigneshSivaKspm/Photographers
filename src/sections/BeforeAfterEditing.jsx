import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import DemoNotice from '../components/DemoNotice';
import { EDITING_COMPARISONS } from '../data/laboratory';
import { getCanonicalImage } from '../data/gallery';

export default function BeforeAfterEditing() {
  const [selectedComparison, setSelectedComparison] = useState(EDITING_COMPARISONS[0]);
  const sourceImage = getCanonicalImage(selectedComparison.imageKey);

  return (
    <section
      id="editing-comparison"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="EXHIBITION 18 / THE ART OF POST-PRODUCTION"
            title="SMALL DETAILS. BEAUTIFUL DIFFERENCES."
          />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238] border border-[#343437] bg-[#1B1B1D] px-3 py-2 self-start lg:self-end">
            FROM CAPTURE TO FINAL FRAME
          </span>
        </div>

        {/* 4 Matched Source Comparison Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" role="tablist">
          {EDITING_COMPARISONS.map((comp) => {
            const active = selectedComparison.id === comp.id;
            return (
              <button
                key={comp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedComparison(comp)}
                className={`text-left p-4 border rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FF6238] text-[#101010] border-[#FF6238]'
                    : 'bg-[#1B1B1D] text-[#EDEDEF] border-[#343437] hover:border-[#AAAAB0]'
                }`}
              >
                <span
                  className={`font-mono-tech text-[10px] block ${
                    active ? 'text-[#101010]/80' : 'text-[#FF6238]'
                  }`}
                >
                  COMPARISON {comp.index}
                </span>
                <span className="font-display text-xl uppercase mt-0.5 block">{comp.title}</span>
              </button>
            );
          })}
        </div>

        <BeforeAfterSlider
          key={selectedComparison.id}
          imageSrc={sourceImage.src}
          alt={selectedComparison.alt}
          beforeLabel={selectedComparison.beforeLabel}
          afterLabel={selectedComparison.afterLabel}
          beforeFilter={selectedComparison.beforeFilter}
          afterFilter={selectedComparison.afterFilter}
          title={selectedComparison.title}
          explanation={selectedComparison.explanation}
        />

        <DemoNotice>
          Before-and-after images are illustrative editing examples. Actual editing scope, image suitability and post-production requirements must be discussed with a real photographer.
        </DemoNotice>
      </div>
    </section>
  );
}
