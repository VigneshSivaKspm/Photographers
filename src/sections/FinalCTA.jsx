import React from 'react';
import { PrimaryButton } from '../components/PrimaryButton';
import { getCanonicalImage } from '../data/gallery';

export default function FinalCTA() {
  const bgImg = getCanonicalImage('couple-golden-hour');

  return (
    <section
      id="final-cta"
      className="relative bg-[#080808] text-[#EDEDEF] overflow-hidden border-b border-[#343437]"
    >
      <img
        src={bgImg.src}
        alt={bgImg.alt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-[#101010]/75"
      />

      <div className="relative exhibition-container py-20 sm:py-28 lg:py-36 space-y-8 viewfinder-corners">
        <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FF6238]">
          CLOSING FRAME / BEYOND THE FRAME
        </p>

        <h2 className="type-exhibition-h2 uppercase text-[#EDEDEF] max-w-[14ch]">
          THE MOMENT PASSES.
          <br />
          THE STORY REMAINS.
        </h2>

        <p className="text-base sm:text-lg text-[#EDEDEF]/85 max-w-[60ch] leading-relaxed">
          From the moments that define your life to the imagery that represents your brand, discover thoughtful photography concepts inspired by the extraordinary beauty of visual storytelling.
        </p>

        <div className="space-y-2 pt-1">
          <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#D6CCBB]">
            &ldquo;Every frame holds something worth remembering.&rdquo;
          </p>
          <p lang="ta" className="font-tamil text-base sm:text-lg text-[#FF6238]">
            &ldquo;நினைவுகள் மறையலாம்; புகைப்படங்கள் கதைகளைச் சொல்லும்.&rdquo;
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <PrimaryButton href="#consultation" variant="orange">
            Let&apos;s Create Your Next Frame
          </PrimaryButton>
          <PrimaryButton href="#visual-archive" variant="outlineDark">
            Explore the Visual Archive
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
