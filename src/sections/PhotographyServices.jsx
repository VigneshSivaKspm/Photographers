import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import AccessibleDialog from '../components/AccessibleDialog';
import DemoNotice from '../components/DemoNotice';
import { PrimaryButton } from '../components/PrimaryButton';
import { PHOTOGRAPHY_SERVICES } from '../data/photographyServices';
import { PHOTOGRAPHY_STYLES } from '../data/laboratory';
import { PHOTOGRAPHY_PROJECTS } from '../data/photographyProjects';
import { getCanonicalImage } from '../data/gallery';

export default function PhotographyServices({
  selectedService,
  onSelectService,
  onApplyToConsultation,
}) {
  const weddingSrv = PHOTOGRAPHY_SERVICES[0];
  const dominantPair = [PHOTOGRAPHY_SERVICES[1], PHOTOGRAPHY_SERVICES[3]];
  const commercialFeature = PHOTOGRAPHY_SERVICES[6];
  const remainingServices = PHOTOGRAPHY_SERVICES.filter(
    (s) => ![weddingSrv.id, dominantPair[0].id, dominantPair[1].id, commercialFeature.id].includes(s.id)
  );

  const activeStyles = selectedService
    ? PHOTOGRAPHY_STYLES.filter((st) => selectedService.relatedStyleIds.includes(st.id))
    : [];
  const activeProjects = selectedService
    ? PHOTOGRAPHY_PROJECTS.filter((pr) => selectedService.relatedProjectIds.includes(pr.id))
    : [];

  return (
    <section
      id="services"
      className="exhibition-section bg-[#F8F7F3] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-14">
        <SectionHeading
          theme="light"
          label="EXHIBITION 03 / WHAT WE CREATE"
          title="ONE STUDIO. MANY PERSPECTIVES."
          description="Explore a multidisciplinary photography collection inspired by meaningful personal moments, creative editorial projects and professionally presented commercial visual experiences."
        />

        {/* Full-Width Wedding Photography Feature */}
        <article
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#E2E2E3]"
        >
          <div className="lg:col-span-7 overflow-hidden bg-[#101010]">
            <img
              src={getCanonicalImage(weddingSrv.imageKey).src}
              alt={weddingSrv.alt}
              loading="lazy"
              className="w-full h-full min-h-[280px] max-h-[460px] object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B83D20]">
                SERVICE {weddingSrv.index} / FEATURED DISCIPLINE
              </span>
              <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#202024] mt-2">
                {weddingSrv.name}
              </h3>
              <p className="text-sm sm:text-base text-[#595960] leading-relaxed mt-3">
                {weddingSrv.shortDescription}
              </p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#202024]">
                {weddingSrv.sampleScope.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF6238]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <PrimaryButton onClick={() => onSelectService(weddingSrv)} variant="dark">
              {weddingSrv.ctaLabel}
            </PrimaryButton>
          </div>
        </article>

        {/* Two Dominant Photographic Service Compositions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {dominantPair.map((srv, idx) => {
            const img = getCanonicalImage(srv.imageKey);
            return (
              <article
                key={srv.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="bg-[#FFFFFF] border border-[#E2E2E3] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#101010]">
                    <img
                      src={img.src}
                      alt={srv.alt}
                      loading="lazy"
                      style={{ objectPosition: img.focalPoint }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B83D20]">
                      SERVICE {srv.index}
                    </span>
                    <h3 className="font-display text-3xl uppercase text-[#202024]">{srv.name}</h3>
                    <p className="text-sm text-[#595960] leading-relaxed">{srv.shortDescription}</p>
                  </div>
                </div>
                <div className="px-6 sm:px-8 pb-6">
                  <button
                    type="button"
                    onClick={() => onSelectService(srv)}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#202024] hover:text-[#B83D20] pb-1 border-b border-[#B8B9BC] cursor-pointer"
                  >
                    <span>{srv.ctaLabel}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Large Commercial Photography Feature */}
        <article
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 bg-[#101010] text-[#EDEDEF] border border-[#343437]"
        >
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6 order-2 lg:order-1">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#FF6238]">
                SERVICE {commercialFeature.index} / COMMERCIAL SHOWCASE
              </span>
              <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#EDEDEF] mt-2">
                {commercialFeature.name}
              </h3>
              <p className="text-sm sm:text-base text-[#AAAAB0] leading-relaxed mt-3">
                {commercialFeature.shortDescription}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#EDEDEF]">
                {commercialFeature.sampleScope.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF6238]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <PrimaryButton onClick={() => onSelectService(commercialFeature)} variant="orange">
              {commercialFeature.ctaLabel}
            </PrimaryButton>
          </div>
          <div className="lg:col-span-7 overflow-hidden order-1 lg:order-2">
            <img
              src={getCanonicalImage(commercialFeature.imageKey).src}
              alt={commercialFeature.alt}
              loading="lazy"
              className="w-full h-full min-h-[260px] max-h-[420px] object-cover"
            />
          </div>
        </article>

        {/* Remaining Eight Numbered Compact Service Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {remainingServices.map((srv, idx) => {
            const img = getCanonicalImage(srv.imageKey);
            return (
              <article
                key={srv.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
                className="bg-[#FFFFFF] border border-[#E2E2E3] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#1B1B1D]">
                    <img
                      src={img.src}
                      alt={srv.alt}
                      loading="lazy"
                      style={{ objectPosition: img.focalPoint }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20]">
                      SERVICE {srv.index}
                    </span>
                    <h3 className="font-display text-2xl uppercase text-[#202024]">{srv.name}</h3>
                    <p className="text-xs sm:text-sm text-[#595960] leading-relaxed">
                      {srv.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(srv)}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#202024] hover:text-[#B83D20] cursor-pointer"
                  >
                    <span>{srv.ctaLabel}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Service Detail Dialog */}
      <AccessibleDialog
        isOpen={Boolean(selectedService)}
        onClose={() => onSelectService(null)}
        title={selectedService?.name || ''}
        subtitle={`SERVICE ${selectedService?.index || ''} / ILLUSTRATIVE CONCEPT`}
      >
        {selectedService && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5">
                <img
                  src={getCanonicalImage(selectedService.imageKey).src}
                  alt={selectedService.alt}
                  className="w-full aspect-[4/3] object-cover border border-[#343437]"
                />
              </div>
              <div className="md:col-span-7 space-y-4">
                <p className="text-sm sm:text-base text-[#EDEDEF] leading-relaxed">
                  {selectedService.detailedDescription}
                </p>
                <div>
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FF6238] mb-2">
                    ILLUSTRATIVE COVERAGE SCOPE
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-[#AAAAB0]">
                    {selectedService.sampleScope.map((item) => (
                      <li key={item}>&bull; {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FF6238] mb-2">
                    SAMPLE DELIVERABLE CONCEPTS
                  </h4>
                  <ul className="space-y-1 text-sm text-[#AAAAB0]">
                    {selectedService.deliverables.map((del) => (
                      <li key={del}>&bull; {del}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#343437]">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0] mb-1.5">
                  SUGGESTED PHOTOGRAPHY STYLES
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeStyles.map((st) => (
                    <span
                      key={st.id}
                      className="px-2.5 py-1 bg-[#101010] border border-[#343437] text-xs text-[#EDEDEF]"
                    >
                      {st.title}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0] mb-1.5">
                  RELATED PORTFOLIO CONCEPTS
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProjects.map((pr) => (
                    <span
                      key={pr.id}
                      className="px-2.5 py-1 bg-[#101010] border border-[#343437] text-xs text-[#EDEDEF]"
                    >
                      {pr.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <DemoNotice>{selectedService.disclaimer}</DemoNotice>

            <div className="flex justify-end">
              <PrimaryButton
                href="#consultation"
                onClick={() => {
                  onApplyToConsultation?.({ service: selectedService.name });
                  onSelectService(null);
                }}
                variant="orange"
              >
                Preview Consultation for {selectedService.category}
              </PrimaryButton>
            </div>
          </div>
        )}
      </AccessibleDialog>
    </section>
  );
}
