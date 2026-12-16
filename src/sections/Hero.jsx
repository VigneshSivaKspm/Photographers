import React from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { getCanonicalImage } from '../data/gallery';
import { PrimaryButton } from '../components/PrimaryButton';

const HERO_PANELS = [
  {
    key: 'hero-bw-candid',
    frame: 'FRAME 01',
    discipline: 'Candid Monochrome',
    spanClass: 'lg:col-span-2 lg:h-[360px]',
  },
  {
    key: 'hero-indian-wedding',
    frame: 'FRAME 02',
    discipline: 'Wedding Story',
    spanClass: 'lg:col-span-2 lg:h-[400px]',
  },
  {
    key: 'hero-dominant-portrait',
    frame: 'FRAME 03',
    discipline: 'Fine-Art Portrait',
    dominant: true,
    spanClass: 'lg:col-span-4 lg:h-[520px]',
  },
  {
    key: 'hero-fashion',
    frame: 'FRAME 04',
    discipline: 'Editorial Fashion',
    spanClass: 'lg:col-span-2 lg:h-[410px]',
  },
  {
    key: 'hero-architecture',
    frame: 'FRAME 05',
    discipline: 'Architecture & Light',
    spanClass: 'lg:col-span-2 lg:h-[350px]',
  },
];

const CAPABILITIES = [
  'Wedding Stories',
  'Editorial Portraits',
  'Commercial Imagery',
  'Cinematic Experiences',
];

export default function Hero() {
  const dominantImg = getCanonicalImage('hero-dominant-portrait');

  return (
    <section
      id="hero"
      aria-label="Beyond the Frame — LEO Studios Photographic Exhibition Hero"
      className="relative bg-[#101010] text-[#EDEDEF] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:min-h-[860px] flex flex-col justify-between border-b border-[#343437]"
    >
      <div className="exhibition-container">
        {/* Introductory Exhibition Label & Demo Tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#343437]/80">
          <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#FF6238]">
            LEO STUDIOS / PHOTOGRAPHY &amp; CINEMATIC STORIES
          </p>
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 bg-[#1B1B1D] border border-[#343437] text-[#AAAAB0]">
            FICTIONAL STUDIO DEMONSTRATION
          </span>
        </div>

        {/* Desktop Panoramic 5-Panel Contact Sheet */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-4 items-end mb-10">
          {HERO_PANELS.map((panel, idx) => {
            const img = getCanonicalImage(panel.key);
            return (
              <figure
                key={panel.key}
                style={{ animationDelay: `${idx * 90}ms` }}
                className={`hero-panel-reveal group relative overflow-hidden bg-[#1B1B1D] border ${
                  panel.dominant
                    ? 'border-[#FF6238]/60 viewfinder-corners'
                    : 'border-[#343437]'
                } ${panel.spanClass}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="eager"
                  fetchPriority={panel.dominant ? 'high' : undefined}
                  style={{ objectPosition: img.focalPoint }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#080808]/90 via-[#080808]/45 to-transparent flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#FF6238]">
                    {panel.frame}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#EDEDEF]">
                    {panel.discipline}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Mobile & Tablet Intentional Composition */}
        <div className="lg:hidden space-y-4 mb-8">
          <figure className="relative overflow-hidden border border-[#FF6238]/60 bg-[#1B1B1D] aspect-[3/4] max-h-[480px] w-full viewfinder-corners">
            <img
              src={dominantImg.src}
              alt={dominantImg.alt}
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: dominantImg.focalPoint }}
              className="w-full h-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#080808]/90 to-transparent flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#FF6238]">
                FRAME 03
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#EDEDEF]">
                Fine-Art Portrait
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Oversized Headline + Editorial Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h1 className="type-hero uppercase text-[#EDEDEF]">
              BEYOND
              <br />
              THE <span className="text-[#FF6238]">FRAME.</span>
            </h1>
            <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#D6CCBB] mt-4">
              &ldquo;Some moments happen once. Their stories deserve to last forever.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-[15px] sm:text-[17px] text-[#AAAAB0] leading-relaxed">
              Explore wedding photography, cinematic storytelling, contemporary portraits, commercial imagery and meaningful visual experiences — thoughtfully composed, beautifully presented and inspired by the art of seeing.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <PrimaryButton href="#selected-works" variant="orange">
                Explore Selected Work
              </PrimaryButton>
              <PrimaryButton href="#services" variant="outlineDark">
                Discover Photography Services
              </PrimaryButton>
            </div>
          </div>
        </div>

        {/* Mobile Supporting Two Panels */}
        <div className="grid grid-cols-2 gap-3 mt-8 lg:hidden">
          {['hero-indian-wedding', 'hero-bw-candid'].map((key, i) => {
            const img = getCanonicalImage(key);
            return (
              <figure
                key={key}
                className="relative overflow-hidden border border-[#343437] bg-[#1B1B1D] aspect-[4/5]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ objectPosition: img.focalPoint }}
                  className="w-full h-full object-cover"
                />
                <figcaption className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#101010]/85 font-mono-tech text-[9px] text-[#FF6238]">
                  FRAME 0{i + 1}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Capabilities Strip & Technical Labels */}
        <div className="mt-10 pt-6 border-t border-[#343437] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {CAPABILITIES.map((cap, idx) => (
              <span
                key={cap}
                className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#EDEDEF]"
              >
                <span className="text-[#FF6238]">0{idx + 1}</span>
                <span>{cap}</span>
              </span>
            ))}
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#77777D]">
            VISUAL STORIES / SELECTED WORK — {BRAND_CONFIG.tagline}
          </span>
        </div>
      </div>
    </section>
  );
}
