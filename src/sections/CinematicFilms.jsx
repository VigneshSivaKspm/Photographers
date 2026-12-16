import React, { useState } from 'react';
import { Clapperboard, Film } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import AccessibleDialog from '../components/AccessibleDialog';
import DemoNotice from '../components/DemoNotice';
import { CINEMATIC_FILMS } from '../data/disciplines';
import { getCanonicalImage } from '../data/gallery';

export default function CinematicFilms() {
  const [selectedFilm, setSelectedFilm] = useState(null);

  return (
    <section
      id="cinematic-films"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="EXHIBITION 07 / THE MOVING IMAGE"
            title="SOME STORIES NEED MORE THAN A FRAME."
            description="Explore cinematic visual storytelling concepts inspired by meaningful wedding moments, beautiful movement, contemporary commercial imagery and expressive documentary experiences."
          />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238] border border-[#343437] bg-[#1B1B1D] px-3 py-2 self-start lg:self-end">
            MOTION, MEMORY &amp; MEANING — CONCEPT REELS
          </span>
        </div>

        {/* 16:9 Film Poster Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CINEMATIC_FILMS.map((film, idx) => {
            const poster = getCanonicalImage(film.imageKey);
            return (
              <article
                key={film.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
                className="bg-[#1B1B1D] border border-[#343437] flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#080808]">
                    <img
                      src={poster.src}
                      alt={`${film.title} — ${film.category} poster frame`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-[#080808]/35" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 bg-[#101010]/85 border border-[#343437] text-[#FF6238]">
                        {film.index}
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 bg-[#101010]/85 border border-[#343437] text-[#EDEDEF]">
                        {film.duration}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238]">
                      {film.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#EDEDEF]">
                      {film.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#AAAAB0] leading-relaxed">
                      {film.direction} — {film.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => setSelectedFilm(film)}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#343437] bg-[#101010] hover:border-[#FF6238] hover:text-[#FF6238] font-mono-tech text-xs uppercase tracking-[0.14em] text-[#EDEDEF] transition-colors cursor-pointer"
                  >
                    <Film size={15} strokeWidth={1.6} aria-hidden="true" />
                    <span>Inspect Film Concept</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <DemoNotice>
          Illustrative film durations and visual directions describe fictional project formats. No playable commercial video assets are embedded in this frontend demonstration.
        </DemoNotice>
      </div>

      {/* Honest Static Film Concept Dialog (No fake playback or fake buffering) */}
      <AccessibleDialog
        isOpen={Boolean(selectedFilm)}
        onClose={() => setSelectedFilm(null)}
        title={selectedFilm?.title || ''}
        subtitle={
          selectedFilm
            ? `${selectedFilm.index} / ${selectedFilm.category} — ${selectedFilm.duration}`
            : ''
        }
      >
        {selectedFilm && (
          <div className="space-y-5">
            <div className="relative aspect-[16/9] bg-[#080808] border border-[#343437] overflow-hidden">
              <img
                src={getCanonicalImage(selectedFilm.imageKey).src}
                alt={`${selectedFilm.title} conceptual film frame`}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="px-5 py-3 bg-[#101010]/90 border border-[#FF6238]/60 text-center max-w-md">
                  <Clapperboard size={20} className="text-[#FF6238] mx-auto mb-1.5" aria-hidden="true" />
                  <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#EDEDEF]">
                    Static Film Concept Preview
                  </p>
                  <p className="text-xs text-[#AAAAB0] mt-1">
                    Video playback is unavailable in this static demonstration. No licensed motion footage is hosted.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="p-3.5 bg-[#101010] border border-[#343437]">
                <span className="font-mono-tech text-[10px] text-[#FF6238] block">FORMAT</span>
                <span className="text-[#EDEDEF]">{selectedFilm.category}</span>
              </div>
              <div className="p-3.5 bg-[#101010] border border-[#343437]">
                <span className="font-mono-tech text-[10px] text-[#FF6238] block">ILLUSTRATIVE DURATION</span>
                <span className="text-[#EDEDEF]">{selectedFilm.duration}</span>
              </div>
              <div className="p-3.5 bg-[#101010] border border-[#343437]">
                <span className="font-mono-tech text-[10px] text-[#FF6238] block">VISUAL DIRECTION</span>
                <span className="text-[#EDEDEF]">{selectedFilm.direction}</span>
              </div>
            </div>

            <p className="text-sm text-[#AAAAB0] leading-relaxed">{selectedFilm.description}</p>
          </div>
        )}
      </AccessibleDialog>
    </section>
  );
}
