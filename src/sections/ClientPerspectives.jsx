import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { CLIENT_PERSPECTIVES } from '../data/teamAndEditorial';
import { getCanonicalImage } from '../data/gallery';

export default function ClientPerspectives() {
  const [index, setIndex] = useState(0);
  const current = CLIENT_PERSPECTIVES[index];
  const img = getCanonicalImage(current.imageKey);

  const prev = () =>
    setIndex((i) => (i - 1 + CLIENT_PERSPECTIVES.length) % CLIENT_PERSPECTIVES.length);
  const next = () => setIndex((i) => (i + 1) % CLIENT_PERSPECTIVES.length);

  return (
    <section
      id="client-perspectives"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 31 / THE STORIES PEOPLE VALUE"
          title="PHOTOGRAPHS MEAN DIFFERENT THINGS TO DIFFERENT PEOPLE."
          description="The following fictional perspectives illustrate the photographic experiences customers and businesses may value."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#1B1B1D] border border-[#343437] p-5 sm:p-10">
          <div className="lg:col-span-4">
            <img
              src={img.src}
              alt="Representative black-and-white atmosphere image accompanying fictional perspective"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover grayscale contrast-110 border border-[#343437]"
            />
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em]">
                <span className="text-[#FF6238]">
                  {current.index} / {String(CLIENT_PERSPECTIVES.length).padStart(2, '0')}
                </span>
                <span className="text-[#AAAAB0]">FICTIONAL DEMONSTRATION PERSPECTIVE</span>
              </div>

              <blockquote className="type-editorial-quote italic text-[#EDEDEF] leading-snug">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[#343437]">
                <p className="font-medium text-base text-[#EDEDEF]">&mdash; {current.author}</p>
                <p className="font-mono-tech text-xs text-[#AAAAB0] mt-1">{current.context}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                {CLIENT_PERSPECTIVES.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Select perspective ${idx + 1}`}
                    onClick={() => setIndex(idx)}
                    className={`h-2 rounded-none transition-all cursor-pointer ${
                      idx === index ? 'w-8 bg-[#FF6238]' : 'w-3 bg-[#343437] hover:bg-[#77777D]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous fictional client perspective"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#343437] bg-[#101010] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] cursor-pointer"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next fictional client perspective"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#343437] bg-[#101010] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] cursor-pointer"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <DemoNotice>
          All client perspectives above are fictional illustrative statements. No real customer reviews, star ratings or verified testimonials are represented.
        </DemoNotice>
      </div>
    </section>
  );
}
