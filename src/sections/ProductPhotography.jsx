import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { PRODUCT_CATEGORIES, PRODUCT_PRESENTATION_MODES } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

const MODE_SURFACES = {
  'White Background': 'bg-[#FFFFFF] p-6 border-[#E2E2E3]',
  'Minimalist Studio': 'bg-[#EFEBE3] p-5 border-[#D6CCBB]',
  'Lifestyle Environment': 'bg-[#1B1B1D] p-3 border-[#343437]',
  'Luxury Editorial': 'bg-[#080808] p-4 border-[#FF6238]/50',
  'Product Detail': 'bg-[#222224] p-2 border-[#343437]',
  'Packaging Showcase': 'bg-[#29292D] p-5 border-[#B8B9BC]/40',
};

export default function ProductPhotography() {
  const [selectedCategory, setSelectedCategory] = useState(PRODUCT_CATEGORIES[0]);
  const [selectedMode, setSelectedMode] = useState(PRODUCT_PRESENTATION_MODES[3]);

  const img = getCanonicalImage(selectedCategory.imageKey);

  return (
    <section
      id="product-photography"
      className="exhibition-section bg-[#080808] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 11 / THE COMMERCIAL FRAME"
          title="MAKE THE PRODUCT THE HERO."
          description="Explore professionally presented product photography concepts designed around visual clarity, beautiful material details and consistent commercial presentation."
        />

        {/* Presentation Modes Bar */}
        <div className="space-y-3">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#AAAAB0]">
            PRESENTATION MODE PREVIEW
          </p>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product presentation modes">
            {PRODUCT_PRESENTATION_MODES.map((mode) => {
              const active = selectedMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedMode(mode)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-[2px] font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FF6238] text-[#101010] border-[#FF6238] font-bold'
                      : 'bg-[#1B1B1D] text-[#AAAAB0] border-[#343437] hover:text-[#EDEDEF]'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Product Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 12 Category Selectors */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const active = selectedCategory.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left px-4 py-3 border rounded-[2px] flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B1B1D] border-[#FF6238] text-[#EDEDEF]'
                      : 'bg-[#101010] border-[#343437] text-[#AAAAB0] hover:border-[#77777D] hover:text-[#EDEDEF]'
                  }`}
                >
                  <span className="font-display text-xl uppercase tracking-wide">{cat.name}</span>
                  <span
                    className={`font-mono-tech text-[11px] ${
                      active ? 'text-[#FF6238]' : 'text-[#77777D]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Live Viewer */}
          <div className="lg:col-span-7 bg-[#1B1B1D] border border-[#343437] p-5 sm:p-8 space-y-6">
            <div className={`border transition-all duration-300 ${MODE_SURFACES[selectedMode]}`}>
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full aspect-[4/3] max-h-[420px] object-cover mx-auto ${
                  selectedMode === 'Product Detail' ? 'scale-105' : ''
                }`}
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
                  {selectedCategory.name} &middot; {selectedMode}
                </span>
                <span className="font-mono-tech text-[11px] text-[#AAAAB0]">
                  REF: {selectedCategory.portfolioRef}
                </span>
              </div>
              <h3 className="font-display text-3xl uppercase text-[#EDEDEF]">
                {selectedCategory.name}
              </h3>
              <p className="text-sm text-[#AAAAB0] leading-relaxed">
                {selectedCategory.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#343437] text-xs">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FF6238] mb-1">
                    VISUAL STYLE &amp; LIGHTING
                  </p>
                  <p className="text-[#EDEDEF]">{selectedCategory.visualStyle}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FF6238] mb-1">
                    ILLUSTRATIVE SCOPE
                  </p>
                  <p className="text-[#EDEDEF]">{selectedCategory.scope}</p>
                </div>
              </div>

              <div className="pt-2">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0] mb-1.5">
                  SAMPLE DELIVERABLES
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedCategory.deliverables.map((d) => (
                    <span
                      key={d}
                      className="px-2.5 py-1 bg-[#101010] border border-[#343437] text-xs text-[#EDEDEF]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <DemoNotice>
              Representative product visuals only. No brand endorsements or commercial partnerships are claimed, and product proportions/characteristics are never misleadingly altered.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
