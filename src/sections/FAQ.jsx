import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { FAQ_ITEMS } from '../data/teamAndEditorial';
import { getCanonicalImage } from '../data/gallery';

export default function FAQ() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);
  const portraitImg = getCanonicalImage('hero-dominant-portrait');

  return (
    <section
      id="faq"
      className="exhibition-section bg-[#FFFFFF] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          theme="light"
          label="EXHIBITION 33 / A LITTLE MORE CLARITY"
          title="BEFORE WE GET BEHIND THE LENS."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <figure className="lg:col-span-4 bg-[#F8F7F3] border border-[#E2E2E3] p-3">
            <img
              src={portraitImg.src}
              alt="Monochrome fine-art portrait study accompanying frequently asked questions"
              loading="lazy"
              className="w-full aspect-[3/4] object-cover grayscale contrast-115"
            />
            <figcaption className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#595960]">
              CLIENT INFORMATION DIRECTORY
            </figcaption>
          </figure>

          <div className="lg:col-span-8 divide-y divide-[#E2E2E3] border-y border-[#E2E2E3]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `panel-${item.id}`;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono-tech text-xs text-[#B83D20] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-xl sm:text-2xl uppercase text-[#202024] group-hover:text-[#B83D20] transition-colors">
                          {item.question}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 inline-flex items-center justify-center border border-[#E2E2E3] text-[#202024] shrink-0"
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="pb-5 pl-9 pr-4 text-sm sm:text-base text-[#595960] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
