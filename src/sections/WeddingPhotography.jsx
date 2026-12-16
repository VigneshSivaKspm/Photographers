import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { WEDDING_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

export default function WeddingPhotography() {
  const heroWed = getCanonicalImage('wedding-ceremony');
  const candid1 = getCanonicalImage('wedding-family-moment');
  const candid2 = getCanonicalImage('weddings-bridal');
  const candid3 = getCanonicalImage('wedding-groom');
  const monoFamily = getCanonicalImage('weddings-indian-couple');
  const detailImg = getCanonicalImage('wedding-detail');

  return (
    <section
      id="wedding-photography"
      className="exhibition-section bg-[#080808] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 05 / THE BEAUTY OF REAL MOMENTS"
          title={"NOT POSED.\nJUST FELT."}
          description="Discover wedding photography concepts inspired by fleeting expressions, meaningful traditions, quiet emotional moments and the extraordinary beauty of family celebrations."
        />

        {/* Editorial Wedding Album Sequence */}
        <div className="space-y-5">
          {/* Full-width cinematic frame */}
          <figure data-aos="fade-up" className="relative bg-[#1B1B1D] border border-[#343437]">
            <img
              src={heroWed.src}
              alt={heroWed.alt}
              loading="lazy"
              className="w-full aspect-[16/9] max-h-[540px] object-cover"
            />
            <figcaption className="p-4 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#AAAAB0] border-t border-[#343437]">
              <span>FRAME 01A — SACRED MANDAPAM ATMOSPHERE</span>
              <span className="text-[#FF6238]">TRADITIONAL &amp; CANDID</span>
            </figcaption>
          </figure>

          {/* Three emotional candid portraits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { img: candid1, label: 'FRAME 01B — FAMILY LAUGHTER' },
              { img: candid2, label: 'FRAME 01C — BRIDAL WINDOW LIGHT' },
              { img: candid3, label: 'FRAME 01D — GROOM COURTYARD POISE' },
            ].map((item, i) => (
              <figure
                key={item.label}
                data-aos="fade-up"
                data-aos-delay={i * 70}
                className="bg-[#1B1B1D] border border-[#343437]"
              >
                <img
                  src={item.img.src}
                  alt={item.img.alt}
                  loading="lazy"
                  style={{ objectPosition: item.img.focalPoint }}
                  className="w-full aspect-[4/5] object-cover"
                />
                <figcaption className="p-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0]">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Monochrome family photograph + Close-up detail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <figure
              data-aos="fade-up"
              className="lg:col-span-7 bg-[#1B1B1D] border border-[#343437]"
            >
              <img
                src={monoFamily.src}
                alt={monoFamily.alt}
                loading="lazy"
                className="w-full aspect-[3/2] object-cover grayscale contrast-110"
              />
              <figcaption className="p-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0]">
                FRAME 01E — MONOCHROME COUPLE &amp; FAMILY STILLNESS
              </figcaption>
            </figure>
            <figure
              data-aos="fade-up"
              data-aos-delay="80"
              className="lg:col-span-5 bg-[#1B1B1D] border border-[#343437]"
            >
              <img
                src={detailImg.src}
                alt={detailImg.alt}
                loading="lazy"
                className="w-full aspect-[3/2] lg:h-full object-cover"
              />
              <figcaption className="p-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0]">
                FRAME 01F — JASMINE, SILK &amp; GOLD DETAILS
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Eight Wedding Photography Concepts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {WEDDING_CONCEPTS.map((item) => (
            <div
              key={item.id}
              className="p-5 bg-[#1B1B1D] border border-[#343437] space-y-2"
            >
              <span className="font-mono-tech text-[11px] text-[#FF6238]">{item.index}</span>
              <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#AAAAB0] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
