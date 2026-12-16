import React, { useState } from 'react';
import { Palette, RotateCcw } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import { PHOTOGRAPHY_STYLES } from '../data/laboratory';
import { getCanonicalImage } from '../data/gallery';
import { getComputedStyleFilter } from '../utils/stylePreviewSelectors';

const SAMPLE_SUBJECTS = [
  { key: 'wedding-ceremony', label: 'Wedding Ceremony' },
  { key: 'hero-dominant-portrait', label: 'Studio Portrait' },
  { key: 'fashion-saree', label: 'Fashion Editorial' },
  { key: 'product-watch', label: 'Product Still-Life' },
];

export default function PhotographyStyleLaboratory({
  selectedStyle,
  onSelectStyle,
  onApplyToConsultation,
}) {
  const [viewMode, setViewMode] = useState('colour');
  const [showOriginal, setShowOriginal] = useState(false);
  const [subjectKey, setSubjectKey] = useState(SAMPLE_SUBJECTS[0].key);

  const activeSubject = getCanonicalImage(subjectKey);
  const activeFilter = getComputedStyleFilter(selectedStyle, viewMode, showOriginal);

  const handleReset = () => {
    onSelectStyle(PHOTOGRAPHY_STYLES[0]);
    setViewMode('colour');
    setShowOriginal(false);
  };

  return (
    <section
      id="style-laboratory"
      className="exhibition-section bg-[#101010] text-[#EDEDEF] border-b border-[#343437]"
    >
      <div className="exhibition-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="EXHIBITION 16 / EXPLORE THE AESTHETIC"
            title="ONE MOMENT. DIFFERENT PERSPECTIVES."
            description="Explore how photographic colour, contrast, lighting and editorial direction can influence the visual character of an image."
          />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238] border border-[#343437] bg-[#1B1B1D] px-3 py-2 self-start lg:self-end">
            THE LEO VISUAL LABORATORY
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Representative Visual Preview */}
          <div className="lg:col-span-6 space-y-4">
            {/* Subject Switcher */}
            <div className="flex flex-wrap gap-2">
              {SAMPLE_SUBJECTS.map((subj) => (
                <button
                  key={subj.key}
                  type="button"
                  onClick={() => setSubjectKey(subj.key)}
                  className={`px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] border rounded-[2px] cursor-pointer ${
                    subjectKey === subj.key
                      ? 'bg-[#29292D] border-[#FF6238] text-[#EDEDEF]'
                      : 'bg-[#1B1B1D] border-[#343437] text-[#AAAAB0] hover:text-[#EDEDEF]'
                  }`}
                >
                  {subj.label}
                </button>
              ))}
            </div>

            <figure className="relative bg-[#080808] border border-[#343437] p-3">
              <div className="overflow-hidden aspect-[4/3] bg-[#1B1B1D]">
                <img
                  src={activeSubject.src}
                  alt={`${activeSubject.alt} — previewed with ${
                    showOriginal ? 'Original Representative View' : selectedStyle.title
                  }`}
                  style={{ filter: activeFilter, objectPosition: activeSubject.focalPoint }}
                  className="w-full h-full object-cover transition-[filter] duration-300"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#AAAAB0]">
                <span className="text-[#FF6238]">
                  {showOriginal ? 'ORIGINAL REPRESENTATIVE IMAGE' : `SIMPLIFIED PREVIEW: ${selectedStyle.title}`}
                </span>
                <span>{viewMode === 'monochrome' ? 'MONOCHROME VIEW' : 'COLOUR VIEW'}</span>
              </figcaption>
            </figure>

            {/* View Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setViewMode('colour')}
                className={`min-h-[40px] px-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] border cursor-pointer ${
                  viewMode === 'colour'
                    ? 'bg-[#FF6238] text-[#101010] border-[#FF6238] font-bold'
                    : 'bg-[#1B1B1D] text-[#AAAAB0] border-[#343437]'
                }`}
              >
                Colour View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('monochrome')}
                className={`min-h-[40px] px-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] border cursor-pointer ${
                  viewMode === 'monochrome'
                    ? 'bg-[#FF6238] text-[#101010] border-[#FF6238] font-bold'
                    : 'bg-[#1B1B1D] text-[#AAAAB0] border-[#343437]'
                }`}
              >
                Monochrome View
              </button>
              <button
                type="button"
                onClick={() => setShowOriginal(true)}
                className={`min-h-[40px] px-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] border cursor-pointer ${
                  showOriginal
                    ? 'bg-[#EDEDEF] text-[#101010] border-[#EDEDEF] font-bold'
                    : 'bg-[#1B1B1D] text-[#AAAAB0] border-[#343437]'
                }`}
              >
                Original Image
              </button>
              <button
                type="button"
                onClick={() => setShowOriginal(false)}
                className={`min-h-[40px] px-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] border cursor-pointer ${
                  !showOriginal
                    ? 'bg-[#EDEDEF] text-[#101010] border-[#EDEDEF] font-bold'
                    : 'bg-[#1B1B1D] text-[#AAAAB0] border-[#343437]'
                }`}
              >
                Selected Style
              </button>
            </div>
          </div>

          {/* Right Panel: 12 Style Selectors + Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PHOTOGRAPHY_STYLES.map((st) => {
                const active = selectedStyle.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      onSelectStyle(st);
                      setShowOriginal(false);
                    }}
                    className={`text-left px-3 py-2.5 border rounded-[2px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FF6238] text-[#101010] border-[#FF6238]'
                        : 'bg-[#1B1B1D] text-[#EDEDEF] border-[#343437] hover:border-[#AAAAB0]'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[10px] block ${
                        active ? 'text-[#101010]/80' : 'text-[#FF6238]'
                      }`}
                    >
                      STYLE {st.index}
                    </span>
                    <span className="text-xs font-semibold leading-tight block mt-0.5">
                      {st.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Style Card */}
            <div className="bg-[#1B1B1D] border border-[#343437] p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
                    STYLE {selectedStyle.index} / {selectedStyle.character}
                  </span>
                  <h3 className="font-display text-3xl uppercase text-[#EDEDEF] mt-1">
                    {selectedStyle.title}
                  </h3>
                </div>
                <Palette size={20} className="text-[#FF6238] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-sm text-[#AAAAB0] leading-relaxed">{selectedStyle.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#343437] text-xs">
                <div>
                  <span className="font-mono-tech text-[10px] text-[#FF6238] uppercase block mb-1">
                    COLOUR DIRECTION
                  </span>
                  <span className="text-[#EDEDEF]">{selectedStyle.colourDirection}</span>
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] text-[#FF6238] uppercase block mb-1">
                    CONTRAST CHARACTER
                  </span>
                  <span className="text-[#EDEDEF]">{selectedStyle.contrast}</span>
                </div>
              </div>

              {/* Palette Swatches */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] uppercase text-[#AAAAB0] mr-1">
                    PALETTE:
                  </span>
                  {selectedStyle.swatches.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      style={{ backgroundColor: hex }}
                      className="w-6 h-6 border border-[#343437] inline-block"
                    />
                  ))}
                </div>
                <span className="font-mono-tech text-[10px] text-[#77777D]">
                  SIMPLIFIED CSS DEMONSTRATION
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#343437] text-xs">
                <div>
                  <span className="font-mono-tech text-[10px] text-[#AAAAB0] uppercase block mb-1">
                    SUITABLE DISCIPLINES
                  </span>
                  <p className="text-[#EDEDEF]">{selectedStyle.disciplines.join(' · ')}</p>
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] text-[#AAAAB0] uppercase block mb-1">
                    RELATED CONCEPTS
                  </span>
                  <p className="text-[#EDEDEF]">{selectedStyle.relatedProjects.join(' · ')}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <PrimaryButton
                  href="#consultation"
                  onClick={() => onApplyToConsultation?.({ style: selectedStyle.title })}
                  variant="orange"
                >
                  Explore This Photography Style
                </PrimaryButton>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[54px] px-5 inline-flex items-center justify-center gap-2 border border-[#343437] text-xs font-mono-tech uppercase tracking-[0.12em] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238] cursor-pointer"
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>Reset Visual Style</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <DemoNotice>
          This visual laboratory uses representative images and simplified predefined style variations. It is a photography aesthetic demonstration, not an operational image editor or verified post-production workflow.
        </DemoNotice>
      </div>
    </section>
  );
}
