import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { CREATIVE_DIRECTOR, CREATIVE_TEAM, TEAM_NOTICE } from '../data/teamAndEditorial';
import { getCanonicalImage } from '../data/gallery';

export default function CreativeTeam() {
  const directorImg = getCanonicalImage(CREATIVE_DIRECTOR.imageKey);

  return (
    <section
      id="creative-team"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          label="EXHIBITION 25 / THE PEOPLE BEHIND THE LENS"
          title="DIFFERENT EYES. ONE CREATIVE VISION."
        />

        {/* Creative Director Feature */}
        <article
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 bg-[#1B1B1D] border border-[#343437]"
        >
          <div className="lg:col-span-5 overflow-hidden bg-[#080808]">
            <img
              src={directorImg.src}
              alt={CREATIVE_DIRECTOR.alt}
              loading="lazy"
              className="w-full h-full min-h-[300px] max-h-[460px] object-cover grayscale contrast-110"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
                FICTIONAL CREATIVE DIRECTOR
              </span>
              <h3 className="font-display text-4xl sm:text-5xl uppercase text-[#EDEDEF] mt-1">
                {CREATIVE_DIRECTOR.name}
              </h3>
              <p className="font-mono-tech text-xs text-[#AAAAB0] mt-1">
                {CREATIVE_DIRECTOR.role}
              </p>

              <blockquote className="mt-6 pl-4 border-l-2 border-[#FF6238] font-serif-editorial italic text-xl sm:text-2xl text-[#D6CCBB] leading-snug">
                &ldquo;{CREATIVE_DIRECTOR.message}&rdquo;
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {CREATIVE_DIRECTOR.focus.map((f) => (
                <span
                  key={f}
                  className="px-3 py-1 bg-[#101010] border border-[#343437] font-mono-tech text-[11px] text-[#EDEDEF]"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Seven Supporting Fictional Team Profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CREATIVE_TEAM.map((member, idx) => {
            const img = getCanonicalImage(member.imageKey);
            const isMono = idx % 2 === 1;
            return (
              <article
                key={member.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
                className="bg-[#1B1B1D] border border-[#343437] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/5] overflow-hidden bg-[#080808]">
                    <img
                      src={img.src}
                      alt={`Representative studio portrait placeholder for fictional profile ${member.name}`}
                      loading="lazy"
                      style={{ objectPosition: img.focalPoint }}
                      className={`w-full h-full object-cover ${isMono ? 'grayscale contrast-110' : ''}`}
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="font-mono-tech text-[10px] text-[#FF6238]">
                      ROLE {member.index} / FICTIONAL
                    </span>
                    <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{member.name}</h3>
                    <p className="text-xs text-[#AAAAB0] font-medium">{member.role}</p>
                    <ul className="pt-2 space-y-1 text-xs text-[#AAAAB0]">
                      {member.focus.map((f) => (
                        <li key={f}>&bull; {f}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <DemoNotice>{TEAM_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
