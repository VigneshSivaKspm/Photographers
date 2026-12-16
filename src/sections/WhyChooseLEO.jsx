import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { STUDIO_DIFFERENTIATORS } from '../data/teamAndEditorial';
import { PHOTOGRAPHY_SERVICES } from '../data/photographyServices';
import { PHOTOGRAPHY_PROJECTS } from '../data/photographyProjects';
import { LIGHTING_STYLES, PHOTOGRAPHY_STYLES } from '../data/laboratory';
import { PHOTOGRAPHY_PACKAGES } from '../data/albumsAndWorkflow';
import { GALLERY_FRAMES, getCanonicalImage } from '../data/gallery';

export default function WhyChooseLEO() {
  const monoPortrait = getCanonicalImage('hero-bw-candid');

  // Counts derived directly from implemented demonstration datasets
  const demoCounts = [
    { figure: String(PHOTOGRAPHY_SERVICES.length), label: 'Photography Service Concepts' },
    { figure: String(PHOTOGRAPHY_PROJECTS.length), label: 'Fictional Photography Projects' },
    { figure: String(PHOTOGRAPHY_STYLES.length), label: 'Photography Style Inspirations' },
    { figure: String(LIGHTING_STYLES.length), label: 'Lighting Atmospheres' },
    { figure: String(PHOTOGRAPHY_PACKAGES.length), label: 'Photography Package Concepts' },
    { figure: `${GALLERY_FRAMES.length}+`, label: 'Representative Gallery Assets' },
  ];

  return (
    <section
      id="why-leo"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-14">
        <SectionHeading
          label="EXHIBITION 28 / THE LEO PERSPECTIVE"
          title="THE DIFFERENCE IS IN THE WAY WE SEE."
        />

        {/* Demonstration Scope Counts Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[#343437] border border-[#343437]">
          {demoCounts.map((item) => (
            <div key={item.label} className="bg-[#080808] p-5 text-center sm:text-left">
              <span className="font-display text-5xl sm:text-6xl font-bold text-[#FF6238] block leading-none">
                {item.figure}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#AAAAB0] mt-2 block">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Statement Portrait + Ten Differentiators */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <figure data-aos="fade-up" className="lg:col-span-4 bg-[#1B1B1D] border border-[#343437] p-3">
            <img
              src={monoPortrait.src}
              alt={monoPortrait.alt}
              loading="lazy"
              className="w-full aspect-[3/4] object-cover grayscale contrast-115"
            />
            <figcaption className="mt-3 font-serif-editorial italic text-xl text-[#D6CCBB]">
              &ldquo;Photography is not simply about what we see. It is about what we remember.&rdquo;
            </figcaption>
          </figure>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STUDIO_DIFFERENTIATORS.map((diff) => (
              <div
                key={diff.index}
                className="p-5 bg-[#1B1B1D] border border-[#343437] space-y-1.5"
              >
                <span className="font-mono-tech text-[11px] text-[#FF6238]">{diff.index}</span>
                <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{diff.title}</h3>
                <p className="text-xs sm:text-sm text-[#AAAAB0] leading-relaxed">{diff.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <DemoNotice>
          Displayed figures represent actual static demonstration content counts within this showcase website, not operational business achievements, client volumes or years in operation.
        </DemoNotice>
      </div>
    </section>
  );
}
