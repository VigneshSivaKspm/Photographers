import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { CORPORATE_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

export default function CommercialPhotography() {
  const workspace = getCanonicalImage('corporate-workspace');
  const factory = getCanonicalImage('corporate-factory');
  const watch = getCanonicalImage('product-watch');

  return (
    <section
      id="commercial-photography"
      className="exhibition-section bg-[#F8F7F3] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          theme="light"
          label="EXHIBITION 14 / VISUAL IDENTITY FOR BUSINESS"
          title="SHOW THE WORLD WHO YOUR BRAND IS."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { img: workspace, tag: 'LEADERSHIP & WORKSPACE' },
            { img: factory, tag: 'INDUSTRIAL & TEXTILE CRAFT' },
            { img: watch, tag: 'COMMERCIAL CAMPAIGN STILL' },
          ].map((item, idx) => (
            <figure
              key={item.tag}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="bg-[#FFFFFF] border border-[#E2E2E3] p-3"
            >
              <img
                src={item.img.src}
                alt={item.img.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#B83D20]">
                {item.tag}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CORPORATE_CONCEPTS.map((cc, idx) => (
            <div key={cc.id} className="p-5 bg-[#FFFFFF] border border-[#E2E2E3] space-y-2">
              <span className="font-mono-tech text-[11px] text-[#B83D20]">0{idx + 1}</span>
              <h3 className="font-display text-2xl uppercase text-[#202024]">{cc.title}</h3>
              <p className="text-xs sm:text-sm text-[#595960] leading-relaxed">
                {cc.description}
              </p>
            </div>
          ))}
        </div>

        <DemoNotice theme="light">
          Representative corporate and industrial visuals only. No fabricated corporate client logos, commercial outcomes or verified facility access are represented.
        </DemoNotice>
      </div>
    </section>
  );
}
