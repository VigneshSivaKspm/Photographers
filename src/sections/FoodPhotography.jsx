import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { FOOD_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

export default function FoodPhotography() {
  const dosa = getCanonicalImage('food-southindian');
  const coffee = getCanonicalImage('food-coffee');
  const dessert = getCanonicalImage('food-dessert');
  const lounge = getCanonicalImage('food-hospitality');
  const thali = getCanonicalImage('food-thali');

  return (
    <section
      id="food-photography"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          theme="light"
          label="EXHIBITION 12 / FLAVOUR THROUGH THE LENS"
          title="MAKE THE IMAGE AS INVITING AS THE EXPERIENCE."
        />

        {/* Culinary Editorial Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <figure
            data-aos="zoom-in"
            className="lg:col-span-6 bg-[#FFFFFF] p-3 border border-[#D6CCBB]"
          >
            <img
              src={dosa.src}
              alt={dosa.alt}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#B83D20]">
              01 — SOUTH INDIAN CULINARY CRAFT
            </figcaption>
          </figure>

          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            {[
              { img: coffee, cap: '02 — BRASS FILTER COFFEE' },
              { img: dessert, cap: '03 — ARTISAN PATISSERIE' },
              { img: thali, cap: '04 — OVERHEAD THALI SPREAD' },
              { img: lounge, cap: '05 — HOSPITALITY AMBIENCE' },
            ].map((item, i) => (
              <figure
                key={item.cap}
                data-aos="fade-up"
                data-aos-delay={i * 60}
                className="bg-[#FFFFFF] p-2.5 border border-[#D6CCBB]"
              >
                <img
                  src={item.img.src}
                  alt={item.img.alt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#595960]">
                  {item.cap}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Eight Culinary & Hospitality Photography Concepts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FOOD_CONCEPTS.map((fc, idx) => (
            <div key={fc.id} className="p-5 bg-[#FFFFFF] border border-[#D6CCBB] space-y-2">
              <span className="font-mono-tech text-[11px] text-[#B83D20]">0{idx + 1}</span>
              <h3 className="font-display text-2xl uppercase text-[#202024]">{fc.title}</h3>
              <p className="text-xs sm:text-sm text-[#595960]">{fc.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
