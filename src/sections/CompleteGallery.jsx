import React, { useMemo, useState } from 'react';
import { Expand, Grid3X3, LayoutGrid, Maximize2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';
import DemoNotice from '../components/DemoNotice';
import { GALLERY_FILTERS, GALLERY_FRAMES } from '../data/gallery';
import { filterGalleryItems } from '../utils/gallerySelectors';

const DISPLAY_MODES = [
  { id: 'exhibition', label: 'Exhibition Mode', icon: LayoutGrid },
  { id: 'contact-sheet', label: 'Contact Sheet Mode', icon: Grid3X3 },
  { id: 'large-frame', label: 'Large Frame Mode', icon: Maximize2 },
];

export default function CompleteGallery() {
  const [activeFilter, setActiveFilter] = useState('All Frames');
  const [displayMode, setDisplayMode] = useState('exhibition');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredFrames = useMemo(
    () => filterGalleryItems(GALLERY_FRAMES, activeFilter),
    [activeFilter]
  );

  return (
    <section
      id="complete-gallery"
      className="exhibition-section bg-[#080808] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="EXHIBITION 30 / THE COMPLETE VISUAL COLLECTION"
            title="LOOK CLOSER."
            description="An exhibition of representative images exploring emotion, light, composition, movement, personality and visual craftsmanship."
          />
          <span className="font-mono-tech text-xs text-[#FF6238] border border-[#343437] bg-[#1B1B1D] px-3.5 py-2 self-start lg:self-end">
            THE FRAME COLLECTION — {filteredFrames.length} OF {GALLERY_FRAMES.length} FRAMES
          </span>
        </div>

        {/* Display Modes & Category Filters */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#343437]">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Gallery display modes">
              {DISPLAY_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = displayMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDisplayMode(mode.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 inline-flex items-center gap-2 rounded-[2px] font-mono-tech text-[11px] uppercase tracking-[0.12em] border cursor-pointer ${
                      active
                        ? 'bg-[#EDEDEF] text-[#101010] border-[#EDEDEF] font-bold'
                        : 'bg-[#1B1B1D] text-[#AAAAB0] border-[#343437] hover:text-[#EDEDEF]'
                    }`}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photographs by discipline"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] px-3 py-1 rounded-[2px] font-mono-tech text-[11px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FF6238] text-[#101010] border-[#FF6238] font-bold'
                      : 'bg-[#101010] text-[#AAAAB0] border-[#343437] hover:border-[#EDEDEF] hover:text-[#EDEDEF]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Mode Layouts */}
        {displayMode === 'exhibition' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredFrames.map((frame, idx) => {
              const isWide = idx % 7 === 0;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${frame.title} in gallery lightbox`}
                  className={`group text-left bg-[#1B1B1D] border border-[#343437] hover:border-[#FF6238] transition-colors cursor-pointer flex flex-col justify-between ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className={`relative overflow-hidden bg-[#101010] w-full ${isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      loading="lazy"
                      style={{ objectPosition: frame.focalPoint }}
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                        frame.isMonochrome ? 'grayscale' : ''
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 w-8 h-8 inline-flex items-center justify-center bg-[#101010]/80 border border-[#343437] text-[#EDEDEF] opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand size={14} />
                    </span>
                  </div>
                  <div className="p-3 flex items-center justify-between gap-2 border-t border-[#343437]/80">
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[10px] text-[#FF6238] block">
                        {frame.frameCode} / {frame.category}
                      </span>
                      <span className="text-xs font-medium text-[#EDEDEF] truncate block">
                        {frame.title}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {displayMode === 'contact-sheet' && (
          <div className="contact-sheet-strip p-3 sm:p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {filteredFrames.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${frame.frameCode} ${frame.title}`}
                  className="group text-left bg-[#101010] border border-[#343437] hover:border-[#FF6238] p-1.5 cursor-pointer"
                >
                  <div className="aspect-square overflow-hidden bg-[#080808]">
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        frame.isMonochrome ? 'grayscale' : ''
                      }`}
                    />
                  </div>
                  <span className="mt-1.5 block font-mono-tech text-[9px] text-[#AAAAB0] group-hover:text-[#FF6238] truncate">
                    {frame.frameCode}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {displayMode === 'large-frame' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredFrames.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${frame.title} in large frame lightbox`}
                className="group text-left bg-[#1B1B1D] border border-[#343437] hover:border-[#FF6238] cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#101010]">
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    style={{ objectPosition: frame.focalPoint }}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02] ${
                      frame.isMonochrome ? 'grayscale' : ''
                    }`}
                  />
                </div>
                <div className="p-5 flex items-baseline justify-between gap-4 border-t border-[#343437]">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238]">
                      {frame.frameCode} / {frame.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#EDEDEF] mt-1">
                      {frame.title}
                    </h3>
                    <p className="text-xs text-[#AAAAB0] mt-1">{frame.alt}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        <DemoNotice>
          All gallery images are representative demonstration assets or original conceptual visuals. They do not represent verified LEO Studios assignments, actual clients or commissioned commercial photography projects.
        </DemoNotice>
      </div>

      <GalleryLightbox
        items={filteredFrames}
        isOpen={lightboxIndex !== null}
        currentIndex={lightboxIndex ?? 0}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
