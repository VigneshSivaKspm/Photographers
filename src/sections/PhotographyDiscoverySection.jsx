import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import {
  DISCOVERY_CATEGORIES,
  DISCOVERY_ENVIRONMENTS,
  DISCOVERY_SCOPES,
  DISCOVERY_STYLES,
} from '../data/photographyCategories';
import { PHOTOGRAPHY_SERVICES } from '../data/photographyServices';
import { PHOTOGRAPHY_PACKAGES } from '../data/albumsAndWorkflow';
import { PHOTOGRAPHY_PROJECTS } from '../data/photographyProjects';
import { getCanonicalImage } from '../data/gallery';
import { formatPriceINR } from '../utils/formatPrice';

export default function PhotographyDiscoverySection({ onApplyToConsultation }) {
  const [category, setCategory] = useState('Exploring Options');
  const [style, setStyle] = useState('Exploring Styles');
  const [environment, setEnvironment] = useState('Not Yet Decided');
  const [scope, setScope] = useState('Exploring Options');
  const [hasSearched, setHasSearched] = useState(false);

  const matchingServices = useMemo(() => {
    return PHOTOGRAPHY_SERVICES.filter((srv) => {
      const catOk =
        category === 'Exploring Options' || srv.discoveryCategories.includes(category);
      const styleOk =
        style === 'Exploring Styles' || srv.discoveryStyles.includes(style);
      const envOk =
        environment === 'Not Yet Decided' || srv.discoveryEnvironments.includes(environment);
      const scopeOk =
        scope === 'Exploring Options' || srv.discoveryScopes.includes(scope);
      return catOk && styleOk && envOk && scopeOk;
    });
  }, [category, style, environment, scope]);

  const relatedProjects = useMemo(() => {
    const ids = new Set(matchingServices.flatMap((s) => s.relatedProjectIds));
    return PHOTOGRAPHY_PROJECTS.filter((p) => ids.has(p.id)).slice(0, 4);
  }, [matchingServices]);

  const relatedPackages = useMemo(() => {
    const ids = new Set(matchingServices.flatMap((s) => s.relatedPackageIds));
    return PHOTOGRAPHY_PACKAGES.filter((p) => ids.has(p.id)).slice(0, 3);
  }, [matchingServices]);

  const resetAll = () => {
    setCategory('Exploring Options');
    setStyle('Exploring Styles');
    setEnvironment('Not Yet Decided');
    setScope('Exploring Options');
    setHasSearched(false);
  };

  return (
    <section
      id="discovery"
      className="exhibition-section bg-[#F8F7F3] text-[#202024] border-b border-[#E2E2E3]"
    >
      <div className="exhibition-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="light"
            label="FIND YOUR FRAME / DISCOVERY DIRECTORY"
            title="What Would You Like to Capture?"
            description="Explore photography concepts based on the moments, people, products and stories you wish to represent."
          />
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#595960] hover:text-[#B83D20] cursor-pointer self-start lg:self-end"
          >
            <RotateCcw size={14} strokeWidth={1.7} aria-hidden="true" />
            <span>Reset Discovery Filters</span>
          </button>
        </div>

        {/* Filter Directory Controls */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 sm:p-7 bg-[#FFFFFF] border border-[#E2E2E3] rounded-[2px]"
        >
          <div>
            <label
              htmlFor="disc-cat"
              className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#595960] mb-2"
            >
              01 / Photography Category
            </label>
            <select
              id="disc-cat"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setHasSearched(true);
              }}
              className="w-full min-h-[46px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
            >
              {DISCOVERY_CATEGORIES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="disc-style"
              className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#595960] mb-2"
            >
              02 / Photography Style
            </label>
            <select
              id="disc-style"
              value={style}
              onChange={(e) => {
                setStyle(e.target.value);
                setHasSearched(true);
              }}
              className="w-full min-h-[46px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
            >
              {DISCOVERY_STYLES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="disc-env"
              className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#595960] mb-2"
            >
              03 / Photography Environment
            </label>
            <select
              id="disc-env"
              value={environment}
              onChange={(e) => {
                setEnvironment(e.target.value);
                setHasSearched(true);
              }}
              className="w-full min-h-[46px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
            >
              {DISCOVERY_ENVIRONMENTS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="disc-scope"
              className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#595960] mb-2"
            >
              04 / Illustrative Session Scope
            </label>
            <select
              id="disc-scope"
              value={scope}
              onChange={(e) => {
                setScope(e.target.value);
                setHasSearched(true);
              }}
              className="w-full min-h-[46px] px-3 bg-[#F8F7F3] border border-[#B8B9BC] rounded-[4px] text-sm text-[#202024]"
            >
              {DISCOVERY_SCOPES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <PrimaryButton onClick={() => setHasSearched(true)} variant="orange">
            Explore Matching Photography Concepts
          </PrimaryButton>
          <span className="font-mono-tech text-xs text-[#595960]">
            Showing <strong className="text-[#B83D20]">{matchingServices.length}</strong> illustrative service concept
            {matchingServices.length === 1 ? '' : 's'}
            {hasSearched ? ' matching current filters' : ''}
          </span>
        </div>

        {/* Results or Honest Empty State */}
        {matchingServices.length === 0 ? (
          <div className="p-8 bg-[#EFEBE3] border border-[#D6CCBB] text-center space-y-4">
            <Search size={24} strokeWidth={1.5} className="mx-auto text-[#B83D20]" aria-hidden="true" />
            <h3 className="font-display text-2xl uppercase text-[#202024]">
              No Exact Static Combination Found
            </h3>
            <p className="text-sm text-[#595960] max-w-xl mx-auto">
              This combination of category, style, environment and session scope does not match a single preset concept. Reset any filter or explore a custom scope in the consultation preview.
            </p>
            <PrimaryButton onClick={resetAll} variant="dark">
              Show All Photography Concepts
            </PrimaryButton>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {matchingServices.slice(0, 6).map((srv) => {
                const img = getCanonicalImage(srv.imageKey);
                return (
                  <article
                    key={srv.id}
                    className="bg-[#FFFFFF] border border-[#E2E2E3] flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-[#1B1B1D]">
                        <img
                          src={img.src}
                          alt={srv.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20]">
                          CONCEPT {srv.index} / {srv.category}
                        </span>
                        <h3 className="font-display text-2xl uppercase text-[#202024]">
                          {srv.name}
                        </h3>
                        <p className="text-sm text-[#595960] leading-relaxed">
                          {srv.shortDescription}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3.5 border-t border-[#E2E2E3] flex items-center justify-between gap-2 bg-[#F8F7F3]">
                      <a
                        href="#consultation"
                        onClick={() =>
                          onApplyToConsultation?.({
                            service: srv.name,
                            environment: environment !== 'Not Yet Decided' ? environment : undefined,
                          })
                        }
                        className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#202024] hover:text-[#B83D20]"
                      >
                        Preview in Consultation &rarr;
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Matching Portfolio & Packages Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="p-5 bg-[#FFFFFF] border border-[#E2E2E3] space-y-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B83D20]">
                  RELATED FICTIONAL PORTFOLIO CONCEPTS
                </p>
                <ul className="divide-y divide-[#E2E2E3]">
                  {relatedProjects.map((proj) => (
                    <li key={proj.id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                      <span className="font-medium text-[#202024]">{proj.title}</span>
                      <span className="font-mono-tech text-[11px] text-[#595960]">
                        {proj.discipline} &middot; {proj.location}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 bg-[#FFFFFF] border border-[#E2E2E3] space-y-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B83D20]">
                  ILLUSTRATIVE PACKAGE REFERENCES
                </p>
                <ul className="divide-y divide-[#E2E2E3]">
                  {relatedPackages.map((pkg) => (
                    <li key={pkg.id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                      <span className="font-medium text-[#202024]">{pkg.title}</span>
                      <span className="font-mono-tech text-xs text-[#B83D20]">
                        {formatPriceINR(pkg.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        <DemoNotice theme="light">
          Discovery filtering displays static demonstration concepts only and does not imply live photographer availability or session confirmation.
        </DemoNotice>
      </div>
    </section>
  );
}
