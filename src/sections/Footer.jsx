import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from '../components/BrandLogo';
import AccessibleDialog from '../components/AccessibleDialog';
import DeveloperCredit from '../components/DeveloperCredit';
import DemoNotice from '../components/DemoNotice';

const LEGAL_DIALOGS = {
  privacy: {
    title: 'Privacy Policy — Demo',
    subtitle: 'DEMONSTRATION DATA PROTECTION',
    body: 'This LEO Studios showcase operates entirely as a static frontend website. Personal input fields in the consultation preview are disabled, no cookies or analytics trackers are loaded, and no visitor photographs or enquiries are collected or stored.',
  },
  terms: {
    title: 'Terms & Conditions — Demo',
    subtitle: 'DEMONSTRATION NOTICE',
    body: 'All services, fictional projects, package prices and timelines are illustrative design demonstrations only and do not constitute an offer, commercial quotation or service contract.',
  },
  usage: {
    title: 'Photography Usage Information',
    subtitle: 'LICENSING & CONSENT OVERVIEW',
    body: BRAND_CONFIG.disclaimers.imageNotice,
  },
  portfolio: {
    title: 'Portfolio Disclaimer',
    subtitle: 'FICTIONAL PROJECT ARCHIVE',
    body: BRAND_CONFIG.disclaimers.portfolio,
  },
  pricing: {
    title: 'Pricing Disclaimer',
    subtitle: 'ILLUSTRATIVE SAMPLE FEES',
    body: BRAND_CONFIG.disclaimers.pricing,
  },
  demo: {
    title: 'Demonstration Website',
    subtitle: 'SCOPE & PURPOSE',
    body: BRAND_CONFIG.disclaimers.master,
  },
};

export default function Footer() {
  const [legalKey, setLegalKey] = useState(null);
  const currentYear = new Date().getFullYear();
  const activeLegal = legalKey ? LEGAL_DIALOGS[legalKey] : null;

  return (
    <footer className="bg-[#080808] text-[#EDEDEF] border-t border-[#343437]">
      {/* Top Gallery Closing Statement */}
      <div className="exhibition-container py-14 sm:py-20 border-b border-[#343437]">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FF6238] mb-4">
          CLOSING WALL / {BRAND_CONFIG.businessName}
        </p>
        <p className="type-exhibition-h2 uppercase text-[#EDEDEF]">
          SEE DIFFERENTLY.
          <br />
          CAPTURE MEANINGFULLY.
          <br />
          REMEMBER FOREVER.
        </p>
        <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#D6CCBB] mt-5">
          &ldquo;{BRAND_CONFIG.tagline}&rdquo;
        </p>
      </div>

      {/* Directory Columns */}
      <div className="exhibition-container py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#343437]">
        {/* Brand Info */}
        <div className="lg:col-span-4 space-y-5">
          <BrandLogo size="footer" showSubtitle={true} />
          <p className="text-sm text-[#AAAAB0] leading-relaxed max-w-sm">
            A multidisciplinary photography and visual storytelling website demonstration celebrating meaningful wedding moments, contemporary portraits, cinematic experiences and sophisticated commercial imagery.
          </p>
          <div className="space-y-1 text-xs text-[#AAAAB0] pt-2">
            <p className="text-[#EDEDEF] font-medium">{BRAND_CONFIG.contact.location}</p>
            <p className="font-mono-tech">{BRAND_CONFIG.contact.phone}</p>
            <p>{BRAND_CONFIG.contact.generalEmail}</p>
            <p>{BRAND_CONFIG.contact.commercialEmail}</p>
            <p className="text-[#77777D] pt-1">
              Sample Studio Hours: Monday–Saturday, 9 AM–7 PM
            </p>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
            Quick Navigation
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-[#AAAAB0]">
            {BRAND_CONFIG.navigation.quickFooter.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="hover:text-[#FF6238] transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Photography Services */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
            Photography Services
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-xs sm:text-sm text-[#AAAAB0]">
            {[
              { label: 'Wedding Photography', href: '#wedding-photography' },
              { label: 'Couple Photography', href: '#couple-photography' },
              { label: 'Cinematography', href: '#cinematic-films' },
              { label: 'Portrait Photography', href: '#portrait-photography' },
              { label: 'Family Photography', href: '#family-photography' },
              { label: 'Fashion Photography', href: '#fashion-photography' },
              { label: 'Product Photography', href: '#product-photography' },
              { label: 'Food Photography', href: '#food-photography' },
              { label: 'Architecture Photography', href: '#architecture-photography' },
              { label: 'Corporate Photography', href: '#commercial-photography' },
              { label: 'Event Photography', href: '#documentary-photography' },
              { label: 'Documentary Photography', href: '#documentary-photography' },
            ].map((item) => (
              <li key={item.label}>
                <a href={item.href} className="hover:text-[#FF6238] transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Photography Resources & Social Placeholders */}
        <div className="lg:col-span-3 space-y-6">
          <div className="space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF6238]">
              Photography Resources
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#AAAAB0]">
              {BRAND_CONFIG.navigation.resourceFooter.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[#FF6238] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#343437]">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#77777D]">
              Social Placeholders (Demo Only)
            </p>
            <div className="flex flex-wrap gap-2">
              {BRAND_CONFIG.socialPlaceholders.map((soc) => (
                <span
                  key={soc.id}
                  title={soc.note}
                  className="px-2 py-0.5 bg-[#101010] border border-[#343437] font-mono-tech text-[10px] text-[#AAAAB0]"
                >
                  {soc.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimers & Legal Row */}
      <div className="exhibition-container py-8 space-y-5 bg-[#101010]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DemoNotice>{BRAND_CONFIG.disclaimers.master}</DemoNotice>
          <DemoNotice>{BRAND_CONFIG.disclaimers.imageNotice}</DemoNotice>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-[#343437] text-xs text-[#AAAAB0]">
          <p>&copy; {currentYear} {BRAND_CONFIG.businessName}. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {[
              { key: 'privacy', label: 'Privacy Policy — Demo' },
              { key: 'terms', label: 'Terms & Conditions — Demo' },
              { key: 'usage', label: 'Photography Usage Information' },
              { key: 'portfolio', label: 'Portfolio Disclaimer' },
              { key: 'pricing', label: 'Pricing Disclaimer' },
              { key: 'demo', label: 'Demonstration Website' },
            ].map((link) => (
              <button
                key={link.key}
                type="button"
                onClick={() => setLegalKey(link.key)}
                className="hover:text-[#FF6238] underline-offset-4 hover:underline cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mandatory Absolute Bottom Developer Attribution */}
      <DeveloperCredit />

      {/* Legal Information Dialog */}
      <AccessibleDialog
        isOpen={Boolean(activeLegal)}
        onClose={() => setLegalKey(null)}
        title={activeLegal?.title || ''}
        subtitle={activeLegal?.subtitle || ''}
        maxWidth="max-w-2xl"
      >
        {activeLegal && (
          <p className="text-sm sm:text-base text-[#EDEDEF] leading-relaxed">
            {activeLegal.body}
          </p>
        )}
      </AccessibleDialog>
    </footer>
  );
}
