import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import BrandLogo from '../components/BrandLogo';
import DemoNotice from '../components/DemoNotice';
import { ALBUM_CONCEPTS, ALBUM_SPREADS } from '../data/albumsAndWorkflow';
import { getCanonicalImage } from '../data/gallery';

export default function AlbumsAndPrints() {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const activeSpread = ALBUM_SPREADS[spreadIdx];
  const leftImg = getCanonicalImage(activeSpread.leftImageKey);
  const rightImg = getCanonicalImage(activeSpread.rightImageKey);

  const prevSpread = () =>
    setSpreadIdx((i) => (i - 1 + ALBUM_SPREADS.length) % ALBUM_SPREADS.length);
  const nextSpread = () => setSpreadIdx((i) => (i + 1) % ALBUM_SPREADS.length);

  return (
    <section
      id="albums-prints"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <SectionHeading
              theme="light"
              label="EXHIBITION 21 / MEMORIES YOU CAN HOLD"
              title="BEAUTIFUL STORIES DESERVE BEAUTIFUL PRESENTATION."
            />
          </div>

          {/* Fictional Studio-Branded Album Box Mockup featuring exact official LEO logo */}
          <div className="lg:col-span-4 bg-[#101010] text-[#EDEDEF] p-6 border border-[#343437] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238]">
                ARCHIVE FOLIO BOX CONCEPT
              </span>
              <BookOpen size={16} className="text-[#AAAAB0]" aria-hidden="true" />
            </div>
            <div className="py-4 border-y border-[#343437] flex justify-center">
              <BrandLogo size="compact" showSubtitle={true} />
            </div>
            <p className="font-mono-tech text-[10px] text-[#AAAAB0] text-center uppercase tracking-[0.12em]">
              Linen Keepsake Presentation Mockup — Illustrative Concept
            </p>
          </div>
        </div>

        {/* Manual Interactive Layflat Album Spread Viewer */}
        <div
          data-aos="fade-up"
          className="bg-[#FFFFFF] border border-[#D6CCBB] p-5 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E2E3]">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B83D20]">
                {activeSpread.spreadNumber} — MANUAL SPREAD PREVIEW
              </span>
              <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#202024] mt-1">
                {activeSpread.chapterTitle}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSpread}
                aria-label="Previous album spread"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#B8B9BC] bg-[#F8F7F3] text-[#202024] hover:border-[#101010] hover:bg-[#101010] hover:text-[#F8F7F3] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSpread}
                aria-label="Next album spread"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#B8B9BC] bg-[#F8F7F3] text-[#202024] hover:border-[#101010] hover:bg-[#101010] hover:text-[#F8F7F3] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Open Two-Page Layflat Spread */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 bg-[#D6CCBB] p-2 sm:p-4 border border-[#B8B9BC]">
            <figure className="bg-[#F8F7F3] p-4 sm:p-6 flex flex-col justify-between">
              <img
                src={leftImg.src}
                alt={leftImg.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover border border-[#E2E2E3]"
              />
              <figcaption className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#595960]">
                {activeSpread.leftNote}
              </figcaption>
            </figure>
            <figure className="bg-[#F8F7F3] p-4 sm:p-6 flex flex-col justify-between">
              <img
                src={rightImg.src}
                alt={rightImg.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover border border-[#E2E2E3]"
              />
              <figcaption className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#595960] md:text-right">
                {activeSpread.rightNote}
              </figcaption>
            </figure>
          </div>

          <p className="text-sm text-[#595960]">{activeSpread.caption}</p>
        </div>

        {/* Eight Illustrative Presentation Formats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALBUM_CONCEPTS.map((alb) => (
            <div
              key={alb.id}
              className="p-5 bg-[#FFFFFF] border border-[#D6CCBB] flex flex-col justify-between space-y-3"
            >
              <div>
                <span className="font-mono-tech text-[10px] text-[#B83D20]">{alb.index}</span>
                <h3 className="font-display text-2xl uppercase text-[#202024] mt-1">{alb.title}</h3>
                <p className="text-xs text-[#595960] mt-1.5 leading-relaxed">{alb.description}</p>
              </div>
              <p className="font-mono-tech text-[10px] text-[#595960] pt-2 border-t border-[#E2E2E3]">
                {alb.material}
              </p>
            </div>
          ))}
        </div>

        <DemoNotice theme="light">
          All album specifications, paper finishes and spread previews are illustrative static concepts. No album creation, file upload or print ordering service is available.
        </DemoNotice>
      </div>
    </section>
  );
}
