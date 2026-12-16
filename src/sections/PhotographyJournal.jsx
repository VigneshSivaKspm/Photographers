import React, { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import AccessibleDialog from '../components/AccessibleDialog';
import DemoNotice from '../components/DemoNotice';
import { JOURNAL_ARTICLES } from '../data/teamAndEditorial';
import { getCanonicalImage } from '../data/gallery';

export default function PhotographyJournal() {
  const [activeArticle, setActiveArticle] = useState(null);
  const featured = JOURNAL_ARTICLES[0];
  const rest = JOURNAL_ARTICLES.slice(1);
  const featuredImg = getCanonicalImage(featured.imageKey);

  return (
    <section
      id="journal"
      className="exhibition-section bg-[#EFEBE3] text-[#202024] border-b border-[#D6CCBB]"
    >
      <div className="exhibition-container space-y-12">
        <SectionHeading
          theme="light"
          label="EXHIBITION 29 / NOTES FROM BEHIND THE LENS"
          title="THOUGHTS ON THE ART OF SEEING."
        />

        {/* Featured Essay */}
        <article
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#D6CCBB]"
        >
          <div className="lg:col-span-6 overflow-hidden">
            <img
              src={featuredImg.src}
              alt={featuredImg.alt}
              loading="lazy"
              className="w-full h-full min-h-[260px] max-h-[420px] object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B83D20]">
                {featured.index} / {featured.category}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#202024] mt-2">
                {featured.title}
              </h3>
              <p className="text-sm sm:text-base text-[#595960] mt-3 leading-relaxed">
                {featured.excerpt}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveArticle(featured)}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#202024] hover:text-[#B83D20] pb-1 border-b border-[#B8B9BC] self-start cursor-pointer"
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>Read Full Essay</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Supporting 9 Journal Essays */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((art, idx) => {
            const img = getCanonicalImage(art.imageKey);
            return (
              <article
                key={art.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 50}
                className="bg-[#FFFFFF] border border-[#D6CCBB] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#1B1B1D]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      style={{ objectPosition: img.focalPoint }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B83D20]">
                      {art.index} / {art.category}
                    </span>
                    <h3 className="font-display text-2xl uppercase text-[#202024]">{art.title}</h3>
                    <p className="text-xs sm:text-sm text-[#595960] leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(art)}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#202024] hover:text-[#B83D20] cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <DemoNotice theme="light">
          Journal essays offer general educational photography reflections and do not represent guaranteed studio outcomes or legal advice.
        </DemoNotice>
      </div>

      {/* Article Reading Dialog */}
      <AccessibleDialog
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title || ''}
        subtitle={
          activeArticle ? `${activeArticle.index} / ${activeArticle.category}` : ''
        }
        maxWidth="max-w-3xl"
      >
        {activeArticle && (
          <div className="space-y-6">
            <img
              src={getCanonicalImage(activeArticle.imageKey).src}
              alt={getCanonicalImage(activeArticle.imageKey).alt}
              className="w-full aspect-[16/9] object-cover border border-[#343437]"
            />
            <div className="space-y-4 text-sm sm:text-base text-[#EDEDEF] leading-relaxed">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <DemoNotice>
              Original illustrative essay prepared for the LEO Studios photography website demonstration.
            </DemoNotice>
          </div>
        )}
      </AccessibleDialog>
    </section>
  );
}
