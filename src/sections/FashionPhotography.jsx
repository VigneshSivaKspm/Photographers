import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { FASHION_CONCEPTS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

export default function FashionPhotography() {
  const leadFashion = getCanonicalImage('fashion-saree');
  const zariMacro = getCanonicalImage('fashion-textile');
  const bwFashion = getCanonicalImage('fashion-bw');
  const bridalTissue = getCanonicalImage('fashion-india-silk');

  return (
    <section
      id="fashion-photography"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 10 / FORM, STYLE & EXPRESSION"
          title="FASHION, THROUGH AN EDITORIAL LENS."
        />

        {/* Editorial Magazine Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <figure
            data-aos="fade-up"
            className="lg:col-span-5 bg-[#1B1B1D] border border-[#343437] flex flex-col justify-between"
          >
            <img
              src={leadFashion.src}
              alt={leadFashion.alt}
              loading="lazy"
              style={{ objectPosition: leadFashion.focalPoint }}
              className="w-full aspect-[3/4] object-cover"
            />
            <figcaption className="p-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#AAAAB0] border-t border-[#343437]">
              EDITORIAL PLATE 01 — KANCHIPURAM SILK COURTYARD STUDY
            </figcaption>
          </figure>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure
              data-aos="fade-up"
              data-aos-delay="70"
              className="bg-[#1B1B1D] border border-[#343437] flex flex-col justify-between"
            >
              <img
                src={bwFashion.src}
                alt={bwFashion.alt}
                loading="lazy"
                style={{ objectPosition: bwFashion.focalPoint }}
                className="w-full aspect-[3/4] object-cover grayscale contrast-125"
              />
              <figcaption className="p-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#AAAAB0]">
                PLATE 02 — MONOCHROME POISE
              </figcaption>
            </figure>

            <figure
              data-aos="fade-up"
              data-aos-delay="110"
              className="bg-[#1B1B1D] border border-[#343437] flex flex-col justify-between"
            >
              <img
                src={bridalTissue.src}
                alt={bridalTissue.alt}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
              <figcaption className="p-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#AAAAB0]">
                PLATE 03 — TISSUE ZARI DRAPE
              </figcaption>
            </figure>

            <figure
              data-aos="fade-up"
              className="sm:col-span-2 bg-[#1B1B1D] border border-[#343437]"
            >
              <img
                src={zariMacro.src}
                alt={zariMacro.alt}
                loading="lazy"
                className="w-full aspect-[21/9] object-cover"
              />
              <figcaption className="p-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#FF6238]">
                PLATE 04 — TEXTILE WEAVE &amp; RAKING LIGHT STUDY
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Eight Fashion Concepts */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {FASHION_CONCEPTS.map((f) => (
            <div key={f.id} className="p-4 bg-[#1B1B1D] border border-[#343437]">
              <span className="font-mono-tech text-[10px] text-[#FF6238]">{f.index}</span>
              <h3 className="font-display text-xl sm:text-2xl uppercase text-[#EDEDEF] mt-1">
                {f.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
