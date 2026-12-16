import React, { useMemo, useState } from 'react';
import { LockKeyhole, RotateCcw } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import { BRAND_CONFIG } from '../config/brand';
import { PHOTOGRAPHY_SERVICES } from '../data/photographyServices';
import { PHOTOGRAPHY_STYLES } from '../data/laboratory';
import { PHOTOGRAPHY_PACKAGES } from '../data/albumsAndWorkflow';
import {
  CONSULTATION_OPTIONS,
  COVERAGE_REGIONAL,
  COVERAGE_TAMIL_NADU,
} from '../data/teamAndEditorial';
import { getCanonicalImage } from '../data/gallery';

const LEFT_CONTACT_PHOTOS = [
  'wedding-ceremony',
  'hero-dominant-portrait',
  'luxury-product-stilllife',
  'studio-photographer',
];

export default function PhotographyConsultation({
  preferences,
  onChangePreferences,
  onResetPreferences,
}) {
  const [previewOpen, setPreviewOpen] = useState(false);

  const serviceOptions = useMemo(
    () => PHOTOGRAPHY_SERVICES.map((s) => s.name),
    []
  );
  const styleOptions = useMemo(
    () => [...PHOTOGRAPHY_STYLES.map((s) => s.title), 'Exploring Styles', 'Not Yet Decided'],
    []
  );
  const regionOptions = useMemo(
    () => [
      ...COVERAGE_TAMIL_NADU,
      ...COVERAGE_REGIONAL,
      'Other Region — Information Preview Only',
      'Not Yet Decided',
    ],
    []
  );
  const packageOptions = useMemo(
    () => PHOTOGRAPHY_PACKAGES.map((p) => p.title),
    []
  );

  // Conditional preference visibility by selected service
  const srvLower = (preferences.service || '').toLowerCase();
  const isWeddingOrCinema =
    srvLower.includes('wedding') || srvLower.includes('cinema') || srvLower.includes('couple');
  const isProductOrCommercial =
    srvLower.includes('product') ||
    srvLower.includes('corporate') ||
    srvLower.includes('food') ||
    srvLower.includes('fashion') ||
    srvLower.includes('architecture');

  const updateField = (key, val) => {
    setPreviewOpen(false);
    onChangePreferences({ ...preferences, [key]: val });
  };

  const toggleAdditional = (opt) => {
    setPreviewOpen(false);
    const list = preferences.additional || [];
    const exists = list.includes(opt);
    onChangePreferences({
      ...preferences,
      additional: exists ? list.filter((x) => x !== opt) : [...list, opt],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPreviewOpen(true);
  };

  const handleReset = () => {
    setPreviewOpen(false);
    onResetPreferences();
  };

  return (
    <section
      id="consultation"
      className="exhibition-section bg-[#F8F7F3] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="light"
            label="EXHIBITION 32 / YOUR STORY STARTS HERE"
            title="WHAT STORY WOULD YOU LIKE TO TELL?"
            description="Explore how a professional photography consultation interface may help individuals, families and businesses discover photography preferences, creative directions and illustrative project requirements."
          />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#B83D20] border border-[#D6CCBB] bg-[#EFEBE3] px-3.5 py-2 self-start lg:self-end">
            LET&apos;S CREATE YOUR NEXT FRAME — DEMO
          </span>
        </div>

        {/* Prominent Top Demonstration & Privacy Banner */}
        <DemoNotice theme="light">
          <strong>{BRAND_CONFIG.disclaimers.consultationHeader}</strong>
        </DemoNotice>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Contact Sheet + 3-Step Guide */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 gap-3 bg-[#101010] p-3 border border-[#343437]">
              {LEFT_CONTACT_PHOTOS.map((key, i) => {
                const img = getCanonicalImage(key);
                return (
                  <figure key={key} className="bg-[#1B1B1D] border border-[#343437] p-1.5">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full aspect-[4/5] object-cover"
                    />
                    <figcaption className="mt-1 font-mono-tech text-[9px] text-[#AAAAB0]">
                      REF 0{i + 1}
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            <div className="bg-[#FFFFFF] border border-[#E2E2E3] p-6 space-y-4">
              {[
                { num: '01', title: 'Define the Story', desc: 'Select illustrative disciplines and project categories.' },
                { num: '02', title: 'Explore the Visual Direction', desc: 'Match aesthetics from the Style Laboratory and Lighting Explorer.' },
                { num: '03', title: 'Preview the Photography Requirements', desc: 'Inspect a temporary static summary without transmitting data.' },
              ].map((step) => (
                <div key={step.num} className="flex items-start gap-3.5">
                  <span className="font-mono-tech text-xs text-[#B83D20] font-bold mt-0.5">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl uppercase text-[#202024]">
                      {step.num} — {step.title}
                    </h3>
                    <p className="text-xs text-[#595960]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Privacy-Protected Consultation Preview Interface */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2E2E3] p-5 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E2E3]">
              <h3 className="font-display text-3xl uppercase text-[#202024]">
                Photography Project Enquiry — Demo
              </h3>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#595960]">
                <LockKeyhole size={13} className="text-[#B83D20]" aria-hidden="true" />
                <span>NO PERSONAL DATA COLLECTED</span>
              </span>
            </div>

            {/* Disabled / Non-Editable Personal Placeholders */}
            <fieldset className="p-4 bg-[#EFEBE3]/70 border border-[#D6CCBB] space-y-3">
              <legend className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#B83D20] px-1">
                DISABLED PERSONAL PLACEHOLDERS (NON-EDITABLE FOR PRIVACY)
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="demo-name" className="block text-xs font-medium text-[#595960] mb-1">
                    Full Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    disabled
                    readOnly
                    value="Disabled in Demo"
                    aria-describedby="demo-privacy-note"
                    className="w-full min-h-[42px] px-3 bg-[#E2E2E3]/70 border border-[#B8B9BC] rounded-[4px] text-xs text-[#595960] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="demo-phone" className="block text-xs font-medium text-[#595960] mb-1">
                    Mobile Number
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    disabled
                    readOnly
                    value="+91 XXXXX XXXXX"
                    aria-describedby="demo-privacy-note"
                    className="w-full min-h-[42px] px-3 bg-[#E2E2E3]/70 border border-[#B8B9BC] rounded-[4px] text-xs text-[#595960] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="demo-email" className="block text-xs font-medium text-[#595960] mb-1">
                    Email Address
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    disabled
                    readOnly
                    value="demo@leostudios.example"
                    aria-describedby="demo-privacy-note"
                    className="w-full min-h-[42px] px-3 bg-[#E2E2E3]/70 border border-[#B8B9BC] rounded-[4px] text-xs text-[#595960] cursor-not-allowed"
                  />
                </div>
              </div>
              <p id="demo-privacy-note" className="font-mono-tech text-[10px] text-[#595960]">
                Name, mobile, email and free-text notes are intentionally disabled. Do not enter personal, event date, address or child details.
              </p>
            </fieldset>

            {/* Interactive Temporary Preference Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="con-service" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Photography Service
                </label>
                <select
                  id="con-service"
                  value={preferences.service}
                  onChange={(e) => updateField('service', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {serviceOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-style" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Photography Style
                </label>
                <select
                  id="con-style"
                  value={preferences.style}
                  onChange={(e) => updateField('style', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {styleOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-type" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Project Type
                </label>
                <select
                  id="con-type"
                  value={preferences.projectType}
                  onChange={(e) => updateField('projectType', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.projectTypes.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-period" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Illustrative Project Period
                </label>
                <select
                  id="con-period"
                  value={preferences.period}
                  onChange={(e) => updateField('period', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.projectPeriods.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-region" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Preferred Photography Region
                </label>
                <select
                  id="con-region"
                  value={preferences.region}
                  onChange={(e) => updateField('region', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {regionOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-env" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Photography Environment
                </label>
                <select
                  id="con-env"
                  value={preferences.environment}
                  onChange={(e) => updateField('environment', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.environments.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-scope" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Illustrative Coverage Scope
                </label>
                <select
                  id="con-scope"
                  value={preferences.coverageScope}
                  onChange={(e) => updateField('coverageScope', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.coverageScopes.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-pkg" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Preferred Photography Package
                </label>
                <select
                  id="con-pkg"
                  value={preferences.pkg}
                  onChange={(e) => updateField('pkg', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {packageOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-edit" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Editing Style Preference
                </label>
                <select
                  id="con-edit"
                  value={preferences.editingStyle}
                  onChange={(e) => updateField('editingStyle', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.editingStyles.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-deliv" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Illustrative Deliverable Preference
                </label>
                <select
                  id="con-deliv"
                  value={preferences.deliverable}
                  onChange={(e) => updateField('deliverable', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.deliverables.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-format" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Photography Presentation Format
                </label>
                <select
                  id="con-format"
                  value={preferences.presentationFormat}
                  onChange={(e) => updateField('presentationFormat', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.presentationFormats.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="con-budget" className="block text-xs font-semibold text-[#202024] mb-1.5">
                  Illustrative Budget Scenario
                </label>
                <select
                  id="con-budget"
                  value={preferences.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                >
                  {CONSULTATION_OPTIONS.budgetScenarios.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              {/* Conditional Commercial Usage Preference */}
              {(isProductOrCommercial || !isWeddingOrCinema) && (
                <div className="sm:col-span-2">
                  <label htmlFor="con-usage" className="block text-xs font-semibold text-[#202024] mb-1.5">
                    Commercial Usage Preference (Illustrative Only — Not a Licence Agreement)
                  </label>
                  <select
                    id="con-usage"
                    value={preferences.commercialUsage}
                    onChange={(e) => updateField('commercialUsage', e.target.value)}
                    className="w-full min-h-[44px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
                  >
                    {CONSULTATION_OPTIONS.commercialUsage.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Conditional Context Hint */}
            <div className="p-3 bg-[#F8F7F3] border border-[#E2E2E3] font-mono-tech text-[11px] text-[#595960]">
              {isWeddingOrCinema
                ? 'Active Service Focus: Wedding & Couple concepts highlight illustrative coverage scope, album spreads and highlight film formats.'
                : isProductOrCommercial
                  ? 'Active Service Focus: Commercial & Editorial concepts emphasise presentation formats, accurate colour refinement and commercial usage scope.'
                  : 'Active Service Focus: General photographic preferences across portrait, family or documentary disciplines.'}
            </div>

            {/* Additional Project Preferences Checkboxes */}
            <div>
              <span className="block text-xs font-semibold text-[#202024] mb-2">
                Additional Project Preferences (Temporary Selection)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {CONSULTATION_OPTIONS.additionalPreferences.map((pref) => {
                  const checked = (preferences.additional || []).includes(pref);
                  return (
                    <label
                      key={pref}
                      className={`flex items-center gap-2 px-3 py-2 border rounded-[4px] text-xs cursor-pointer ${
                        checked
                          ? 'bg-[#FFE3D9] border-[#FF6238] text-[#202024] font-medium'
                          : 'bg-[#F8F7F3] border-[#E2E2E3] text-[#595960]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAdditional(pref)}
                        className="accent-[#FF6238]"
                      />
                      <span>{pref}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Disabled Additional Information Field */}
            <div>
              <label htmlFor="demo-notes" className="block text-xs font-medium text-[#595960] mb-1">
                Additional Information (Disabled in Demo)
              </label>
              <textarea
                id="demo-notes"
                rows={2}
                disabled
                readOnly
                value="Free-text input is disabled so no personal or private details can be entered."
                className="w-full p-3 bg-[#E2E2E3]/70 border border-[#B8B9BC] rounded-[4px] text-xs text-[#595960] cursor-not-allowed"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <PrimaryButton type="submit" variant="orange">
                Preview My Photography Enquiry
              </PrimaryButton>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[54px] px-5 inline-flex items-center justify-center gap-2 border border-[#B8B9BC] rounded-[2px] text-xs font-mono-tech uppercase tracking-[0.12em] text-[#202024] hover:border-[#101010] cursor-pointer"
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Reset Preferences</span>
              </button>
            </div>

            {/* Preview Output Panel */}
            {previewOpen && (
              <div
                role="status"
                aria-live="polite"
                className="p-5 bg-[#101010] text-[#EDEDEF] border border-[#FF6238] space-y-4"
              >
                <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#FF6238]">
                  DEMONSTRATION PREVIEW SUMMARY
                </p>
                <p className="text-sm text-[#EDEDEF] leading-relaxed">
                  {BRAND_CONFIG.disclaimers.consultationSubmit}
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-[#343437] text-xs">
                  <div>
                    <dt className="text-[#AAAAB0]">Selected Service</dt>
                    <dd className="text-[#EDEDEF] font-medium">{preferences.service}</dd>
                  </div>
                  <div>
                    <dt className="text-[#AAAAB0]">Photography Style</dt>
                    <dd className="text-[#EDEDEF] font-medium">{preferences.style}</dd>
                  </div>
                  <div>
                    <dt className="text-[#AAAAB0]">Illustrative Region</dt>
                    <dd className="text-[#EDEDEF] font-medium">{preferences.region}</dd>
                  </div>
                  <div>
                    <dt className="text-[#AAAAB0]">Reference Package</dt>
                    <dd className="text-[#EDEDEF] font-medium">{preferences.pkg}</dd>
                  </div>
                  <div>
                    <dt className="text-[#AAAAB0]">Presentation Format</dt>
                    <dd className="text-[#EDEDEF] font-medium">{preferences.presentationFormat}</dd>
                  </div>
                  <div>
                    <dt className="text-[#AAAAB0]">Budget Scenario</dt>
                    <dd className="text-[#EDEDEF] font-medium">{preferences.budget}</dd>
                  </div>
                </dl>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
