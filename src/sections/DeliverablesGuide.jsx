import React from 'react';
import { FileImage } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import {
  DELIVERABLE_TYPES,
  DELIVERY_CONSIDERATIONS,
  IMAGE_FORMATS,
} from '../data/albumsAndWorkflow';

export default function DeliverablesGuide() {
  return (
    <section
      id="deliverables-guide"
      className="exhibition-section bg-[#FFFFFF] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-14">
        <SectionHeading
          theme="light"
          label="EXHIBITION 24 / KNOW WHAT YOUR PROJECT MAY INCLUDE"
          title="THE DETAILS BEYOND THE PHOTOGRAPH."
        />

        {/* Twelve Deliverable Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DELIVERABLE_TYPES.map((del) => (
            <div
              key={del.id}
              data-aos="fade-up"
              className="p-5 bg-[#F8F7F3] border border-[#E2E2E3] space-y-2"
            >
              <span className="font-mono-tech text-[11px] text-[#B83D20]">{del.index}</span>
              <h3 className="font-display text-2xl uppercase text-[#202024]">{del.title}</h3>
              <p className="text-xs sm:text-sm text-[#595960] leading-relaxed">
                {del.description}
              </p>
            </div>
          ))}
        </div>

        {/* Image Format Guide + Delivery Considerations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#F8F7F3] border border-[#E2E2E3] p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B83D20]">
                ILLUSTRATIVE IMAGE FORMAT GUIDE
              </p>
              <FileImage size={18} className="text-[#595960]" aria-hidden="true" />
            </div>

            <div className="divide-y divide-[#E2E2E3]">
              {IMAGE_FORMATS.map((item) => (
                <div
                  key={item.format}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-sm font-bold text-[#202024] w-14">
                      {item.format}
                    </span>
                    <span className="text-sm text-[#595960]">{item.purpose}</span>
                  </div>
                  <span className="font-mono-tech text-[10px] px-2 py-0.5 bg-[#FFFFFF] border border-[#E2E2E3] text-[#595960] self-start sm:self-center">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#101010] text-[#EDEDEF] border border-[#343437] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
                DELIVERY CONSIDERATIONS
              </p>
              <h3 className="font-display text-3xl uppercase text-[#EDEDEF] mt-2">
                WHAT INFLUENCES ACTUAL TURNAROUND
              </h3>
              <p className="text-sm text-[#AAAAB0] mt-3 leading-relaxed">
                Actual delivery schedules depend on project parameters agreed before production begins:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#EDEDEF]">
                {DELIVERY_CONSIDERATIONS.map((dc) => (
                  <li key={dc} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-[#FF6238]" aria-hidden="true" />
                    <span>{dc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <DemoNotice>
              Not all file formats are included in every package. Raw camera files and expedited turnaround schedules must be addressed separately in an actual agreement.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
