import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import AccessibleDialog from '../components/AccessibleDialog';
import DemoNotice from '../components/DemoNotice';
import { PHOTOGRAPHY_PROJECTS, PORTFOLIO_FILTERS } from '../data/photographyProjects';
import { getCanonicalImage } from '../data/gallery';
import { filterPhotographyProjects } from '../utils/filterPhotographyProjects';
import { BRAND_CONFIG } from '../config/brand';

export default function VisualArchive({ activeFilter, onChangeFilter }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(
    () => filterPhotographyProjects(PHOTOGRAPHY_PROJECTS, activeFilter),
    [activeFilter]
  );

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const supportingProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="visual-archive"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 04 / THE WORK"
          title="STORIES, TOLD IN FRAMES."
          description="Explore fictional photographic assignments inspired by meaningful personal moments, creative editorial work and sophisticated commercial visual storytelling."
        />

        {/* Portfolio Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter photography project concepts by discipline"
          className="flex flex-wrap gap-2 pb-4 border-b border-[#343437]"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onChangeFilter(filter)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-[2px] font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#FF6238] text-[#101010] border-[#FF6238] font-bold'
                    : 'bg-[#1B1B1D] text-[#AAAAB0] border-[#343437] hover:border-[#EDEDEF] hover:text-[#EDEDEF]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Featured Projects (Up to 4 Large Exhibition Features with Sequence Strip) */}
        {featuredProjects.length > 0 && (
          <div className="space-y-8">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FF6238]">
              FEATURED PHOTOGRAPHY STUDIES ({featuredProjects.length})
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredProjects.map((proj, idx) => {
                const mainImg = getCanonicalImage(proj.imageKey);
                return (
                  <article
                    key={proj.id}
                    data-aos="fade-up"
                    data-aos-delay={idx * 70}
                    className="bg-[#1B1B1D] border border-[#343437] flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#080808]">
                        <img
                          src={mainImg.src}
                          alt={mainImg.alt}
                          loading="lazy"
                          style={{ objectPosition: mainImg.focalPoint }}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#101010]/85 border border-[#343437] font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FF6238]">
                          PROJECT {proj.index} / FEATURED
                        </span>
                      </div>

                      {/* Contact-Sheet Mini Sequence */}
                      {proj.sequenceImages && (
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1 p-2 bg-[#222224] border-b border-[#343437]">
                          {proj.sequenceImages.slice(0, 6).map((seq, sIdx) => {
                            const sImg = getCanonicalImage(seq.key);
                            return (
                              <div key={sIdx} className="aspect-square overflow-hidden bg-[#101010]">
                                <img
                                  src={sImg.src}
                                  alt={seq.label}
                                  loading="lazy"
                                  className="w-full h-full object-cover opacity-90"
                                />
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#AAAAB0]">
                          <span>{proj.discipline}</span>
                          <span>ILLUSTRATIVE: {proj.location}</span>
                        </div>
                        <h3 className="type-project-title uppercase text-[#EDEDEF]">
                          {proj.title}
                        </h3>
                        <p className="text-sm text-[#AAAAB0] leading-relaxed">{proj.brief}</p>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#FF6238] hover:text-[#EDEDEF] cursor-pointer"
                      >
                        <span>Inspect Project Concept</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Supporting Projects Archive */}
        {supportingProjects.length > 0 && (
          <div className="space-y-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#AAAAB0]">
              ARCHIVE INDEX ({supportingProjects.length} FICTIONAL CONCEPTS)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {supportingProjects.map((proj, idx) => {
                const img = getCanonicalImage(proj.imageKey);
                return (
                  <article
                    key={proj.id}
                    data-aos="fade-up"
                    data-aos-delay={(idx % 4) * 50}
                    className="bg-[#1B1B1D] border border-[#343437] flex flex-col justify-between group"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-[#080808]">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          style={{ objectPosition: img.focalPoint }}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.12em]">
                          <span className="text-[#FF6238]">{proj.index} / {proj.discipline}</span>
                          <span className="text-[#77777D]">{proj.location}</span>
                        </div>
                        <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-[#AAAAB0] line-clamp-2">{proj.brief}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#EDEDEF] hover:text-[#FF6238] cursor-pointer"
                      >
                        <span>View Concept</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <DemoNotice>{BRAND_CONFIG.disclaimers.portfolio}</DemoNotice>
      </div>

      {/* Project Detail Dialog */}
      <AccessibleDialog
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={
          selectedProject
            ? `PROJECT ${selectedProject.index} / ${selectedProject.discipline} — ${selectedProject.location}`
            : ''
        }
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-6">
                <img
                  src={getCanonicalImage(selectedProject.imageKey).src}
                  alt={getCanonicalImage(selectedProject.imageKey).alt}
                  className="w-full aspect-[4/3] object-cover border border-[#343437]"
                />
              </div>
              <div className="md:col-span-6 space-y-4">
                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238] mb-1">
                    CONCEPTUAL PROJECT BRIEF
                  </h4>
                  <p className="text-sm text-[#EDEDEF] leading-relaxed">{selectedProject.brief}</p>
                </div>
                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238] mb-1.5">
                    CREATIVE DIRECTION
                  </h4>
                  <ul className="space-y-1 text-sm text-[#AAAAB0]">
                    {selectedProject.direction.map((d) => (
                      <li key={d}>&bull; {d}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238] mb-1.5">
                    ILLUSTRATIVE DELIVERABLES
                  </h4>
                  <ul className="space-y-1 text-sm text-[#AAAAB0]">
                    {selectedProject.deliverables.map((del) => (
                      <li key={del}>&bull; {del}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {selectedProject.sequenceImages && (
              <div className="pt-4 border-t border-[#343437]">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238] mb-3">
                  CONCEPTUAL IMAGE SEQUENCE
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedProject.sequenceImages.map((seq, idx) => {
                    const sImg = getCanonicalImage(seq.key);
                    return (
                      <figure key={idx} className="bg-[#101010] border border-[#343437] p-2">
                        <img
                          src={sImg.src}
                          alt={seq.label}
                          className="w-full aspect-[4/3] object-cover"
                        />
                        <figcaption className="mt-1.5 font-mono-tech text-[10px] text-[#AAAAB0]">
                          {seq.label}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}

            <DemoNotice>{BRAND_CONFIG.disclaimers.portfolio}</DemoNotice>
          </div>
        )}
      </AccessibleDialog>
    </section>
  );
}
