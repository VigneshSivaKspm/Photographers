import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import GalleryLightbox from '../components/GalleryLightbox';
import DemoNotice from '../components/DemoNotice';
import { getCanonicalImage, SELECTED_WORKS_OPENING } from '../data/gallery';
import { BRAND_CONFIG } from '../config/brand';

export default function SelectedWorks() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const enrichedItems = useMemo(
    () =>
      SELECTED_WORKS_OPENING.map((item) => {
        const canonical = getCanonicalImage(item.imageKey);
        return {
          ...item,
          src: canonical.src,
          alt: canonical.alt,
          focalPoint: canonical.focalPoint,
        };
      }),
    []
  );

  const renderTile = (item, index, aspectClass = 'aspect-[4/3]', extraClass = '') => (
    <button
      key={item.id}
      type="button"
      onClick={() => setLightboxIndex(index)}
      data-aos="fade-up"
      data-aos-delay={(index % 4) * 60}
      aria-label={`Inspect ${item.title} (${item.discipline}) in lightbox`}
      className={`group text-left relative overflow-hidden bg-[#1B1B1D] border border-[#343437] hover:border-[#FF6238]/70 transition-colors cursor-pointer flex flex-col ${extraClass}`}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          style={{ objectPosition: item.focalPoint }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center bg-[#101010]/80 border border-[#343437] text-[#EDEDEF] opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Expand size={15} strokeWidth={1.6} />
        </span>
      </div>
      <div className="p-4 flex items-baseline justify-between gap-3 border-t border-[#343437]/80">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238] block">
            {item.discipline}
          </span>
          <h3 className="font-display text-xl sm:text-2xl uppercase text-[#EDEDEF] mt-0.5">
            {item.title}
          </h3>
          <p className="text-xs text-[#AAAAB0] mt-1">{item.caption}</p>
        </div>
        <span className="font-mono-tech text-[11px] text-[#77777D] shrink-0">
          0{index + 1}
        </span>
      </div>
    </button>
  );

  return (
    <section
      id="selected-works"
      className="exhibition-section bg-[#080808] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="EXHIBITION 01 / SELECTED FRAMES"
            title="THE ART OF SEEING."
            description="Different subjects. Different perspectives. One creative philosophy — photographs should make you feel something."
          />
          <PrimaryButton href="#visual-archive" variant="outlineDark">
            Enter the Complete Portfolio
          </PrimaryButton>
        </div>

        {/* Asymmetric Gallery-Wall Composition (8 distinct photographs) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Dominant Vertical + Diptych 1 */}
          <div className="lg:col-span-5">
            {renderTile(enrichedItems[0], 0, 'aspect-[3/4] lg:h-[540px]')}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {renderTile(enrichedItems[1], 1, 'aspect-[4/5]')}
            {renderTile(enrichedItems[2], 2, 'aspect-[4/5]')}
            <div className="sm:col-span-2">
              {renderTile(enrichedItems[3], 3, 'aspect-[16/9]')}
            </div>
          </div>

          {/* Large Panoramic Landscape */}
          <div className="lg:col-span-12">
            {renderTile(enrichedItems[4], 4, 'aspect-[16/9] lg:aspect-[21/9]')}
          </div>

          {/* Second Diptych + Detail */}
          <div className="lg:col-span-4">
            {renderTile(enrichedItems[5], 5, 'aspect-[4/3]')}
          </div>
          <div className="lg:col-span-4">
            {renderTile(enrichedItems[6], 6, 'aspect-[4/3]')}
          </div>
          <div className="lg:col-span-4">
            {renderTile(enrichedItems[7], 7, 'aspect-[4/3]')}
          </div>
        </div>

        <DemoNotice>{BRAND_CONFIG.disclaimers.imageNotice}</DemoNotice>
      </div>

      <GalleryLightbox
        items={enrichedItems}
        isOpen={lightboxIndex !== null}
        currentIndex={lightboxIndex ?? 0}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
