import React from 'react';
import { MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import { COUPLE_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

const ROADBOOK_PHOTOS = [
  { key: 'couple-golden-hour', label: 'OOTY HILLS / MORNING MIST' },
  { key: 'couple-silhouette', label: 'POLLACHI / SUNSET SILHOUETTE' },
  { key: 'couple-beach', label: 'COASTAL SHORELINE / GOLDEN HOUR' },
  { key: 'couple-walk', label: 'EVENING REFLECTION / WATERFRONT' },
];

export default function CouplePhotography() {
  return (
    <section
      id="couple-photography"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="light"
            label="EXHIBITION 06 / TWO PEOPLE, ONE STORY"
            title="THE BEAUTY OF BEING TOGETHER."
          />
          <PrimaryButton href="#consultation" variant="dark">
            Explore Couple Photography Concepts
          </PrimaryButton>
        </div>

        {/* Photographic Roadbook Spread */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROADBOOK_PHOTOS.map((item, idx) => {
            const img = getCanonicalImage(item.key);
            return (
              <figure
                key={item.key}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="bg-[#FFFFFF] p-3 border border-[#D6CCBB]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover"
                />
                <figcaption className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#B83D20]">
                  {item.label}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Eight Couple Concepts & Illustrative Location Inspirations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COUPLE_CONCEPTS.map((c) => (
            <div
              key={c.id}
              className="p-5 bg-[#FFFFFF] border border-[#D6CCBB] flex flex-col justify-between space-y-3"
            >
              <div>
                <span className="font-mono-tech text-[11px] text-[#B83D20]">{c.index}</span>
                <h3 className="font-display text-2xl uppercase text-[#202024] mt-1">{c.title}</h3>
              </div>
              <p className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#595960]">
                <MapPin size={13} className="text-[#B83D20]" aria-hidden="true" />
                <span>{c.location}</span>
              </p>
            </div>
          ))}
        </div>

        <DemoNotice theme="light">
          Location inspirations (Ooty, Pollachi, Kodaikanal, Coimbatore, Mahabalipuram, Pondicherry and indoor studios) are illustrative concepts only. Photography permissions, entry permits and travel arrangements are not claimed.
        </DemoNotice>
      </div>
    </section>
  );
}
