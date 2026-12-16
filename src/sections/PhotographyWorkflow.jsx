import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { WORKFLOW_STAGES } from '../data/albumsAndWorkflow';

export default function PhotographyWorkflow() {
  return (
    <section
      id="workflow"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="EXHIBITION 22 / THE CREATIVE JOURNEY"
            title="FROM THE FIRST CONVERSATION TO THE FINAL FRAME."
          />
          <PrimaryButton href="#consultation" variant="orange">
            Explore Your Photography Project
          </PrimaryButton>
        </div>

        {/* Horizontal Exhibition Process on Desktop / Vertical Timeline on Mobile */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#343437] border border-[#343437]">
          {WORKFLOW_STAGES.map((st, idx) => (
            <li
              key={st.stage}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
              className="bg-[#101010] p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl sm:text-6xl font-bold text-[#FF6238]">
                  {st.stage}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#77777D]">
                  STAGE {st.stage} / 08
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl uppercase text-[#EDEDEF]">{st.title}</h3>
                <p className="text-xs sm:text-sm text-[#AAAAB0] mt-2 leading-relaxed">
                  {st.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
