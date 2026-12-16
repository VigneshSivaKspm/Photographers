import React, { useEffect, useMemo, useState } from 'react';
import AOS from 'aos';
import { THEME_CONFIG } from './config/theme';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useActiveSection } from './hooks/useActiveSection';
import { PHOTOGRAPHY_SERVICES } from './data/photographyServices';
import { PHOTOGRAPHY_STYLES } from './data/laboratory';
import { PHOTOGRAPHY_PACKAGES } from './data/albumsAndWorkflow';
import { CONSULTATION_OPTIONS } from './data/teamAndEditorial';

import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import ScrollToTop from './components/ScrollToTop';

import Hero from './sections/Hero';
import SelectedWorks from './sections/SelectedWorks';
import PhotographyDiscoverySection from './sections/PhotographyDiscoverySection';
import StudioManifesto from './sections/StudioManifesto';
import PhotographyServices from './sections/PhotographyServices';
import VisualArchive from './sections/VisualArchive';
import WeddingPhotography from './sections/WeddingPhotography';
import CouplePhotography from './sections/CouplePhotography';
import CinematicFilms from './sections/CinematicFilms';
import PortraitPhotography from './sections/PortraitPhotography';
import FamilyPhotography from './sections/FamilyPhotography';
import FashionPhotography from './sections/FashionPhotography';
import ProductPhotography from './sections/ProductPhotography';
import FoodPhotography from './sections/FoodPhotography';
import ArchitecturePhotography from './sections/ArchitecturePhotography';
import CommercialPhotography from './sections/CommercialPhotography';
import DocumentaryPhotography from './sections/DocumentaryPhotography';
import PhotographyStyleLaboratory from './sections/PhotographyStyleLaboratory';
import LightingExplorer from './sections/LightingExplorer';
import BeforeAfterEditing from './sections/BeforeAfterEditing';
import StudioCraftsmanship from './sections/StudioCraftsmanship';
import EquipmentAndStudio from './sections/EquipmentAndStudio';
import AlbumsAndPrints from './sections/AlbumsAndPrints';
import PhotographyWorkflow from './sections/PhotographyWorkflow';
import PhotographyPackages from './sections/PhotographyPackages';
import DeliverablesGuide from './sections/DeliverablesGuide';
import CreativeTeam from './sections/CreativeTeam';
import PrivacyAndLicensing from './sections/PrivacyAndLicensing';
import RegionalCoverage from './sections/RegionalCoverage';
import WhyChooseLEO from './sections/WhyChooseLEO';
import PhotographyJournal from './sections/PhotographyJournal';
import CompleteGallery from './sections/CompleteGallery';
import ClientPerspectives from './sections/ClientPerspectives';
import PhotographyConsultation from './sections/PhotographyConsultation';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const INITIAL_CONSULTATION_PREFERENCES = {
  service: PHOTOGRAPHY_SERVICES[0].name,
  style: PHOTOGRAPHY_STYLES[0].title,
  projectType: CONSULTATION_OPTIONS.projectTypes[0],
  period: CONSULTATION_OPTIONS.projectPeriods[0],
  region: 'Coimbatore',
  environment: CONSULTATION_OPTIONS.environments[8],
  coverageScope: CONSULTATION_OPTIONS.coverageScopes[6],
  pkg: PHOTOGRAPHY_PACKAGES[5].title,
  editingStyle: CONSULTATION_OPTIONS.editingStyles[0],
  deliverable: CONSULTATION_OPTIONS.deliverables[0],
  presentationFormat: CONSULTATION_OPTIONS.presentationFormats[0],
  commercialUsage: CONSULTATION_OPTIONS.commercialUsage[0],
  budget: CONSULTATION_OPTIONS.budgetScenarios[6],
  additional: ['Candid Photography'],
};

export default function App() {
  const prefersReduced = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState('All Projects');
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState(PHOTOGRAPHY_STYLES[0]);
  const [consultationPrefs, setConsultationPrefs] = useState(INITIAL_CONSULTATION_PREFERENCES);

  const trackedSections = useMemo(
    () => ['hero', 'selected-works', 'manifesto', 'services', 'visual-archive', 'cinematic-films', 'journal', 'complete-gallery', 'consultation', 'contact'],
    []
  );
  const activeSection = useActiveSection(trackedSections);

  useEffect(() => {
    AOS.init({
      ...THEME_CONFIG.aos,
      disable: prefersReduced,
    });
  }, [prefersReduced]);

  const handleOpenServiceById = (serviceId) => {
    const found = PHOTOGRAPHY_SERVICES.find((s) => s.id === serviceId);
    if (found) setSelectedService(found);
  };

  const applyToConsultation = (partial) => {
    setConsultationPrefs((prev) => ({
      ...prev,
      ...Object.fromEntries(Object.entries(partial).filter(([, v]) => v !== undefined)),
    }));
  };

  const resetConsultation = () => {
    setConsultationPrefs(INITIAL_CONSULTATION_PREFERENCES);
  };

  return (
    <div className="min-h-screen bg-[#101010] text-[#EDEDEF]">
      <a href="#main-content" className="skip-link">
        Skip to Main Content
      </a>

      <Header
        activeSection={activeSection}
        onSelectPortfolioFilter={setPortfolioFilter}
        onOpenServiceById={handleOpenServiceById}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero />
        <SelectedWorks />
        <PhotographyDiscoverySection onApplyToConsultation={applyToConsultation} />
        <StudioManifesto />
        <PhotographyServices
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onApplyToConsultation={applyToConsultation}
        />
        <VisualArchive
          activeFilter={portfolioFilter}
          onChangeFilter={setPortfolioFilter}
        />
        <WeddingPhotography />
        <CouplePhotography />
        <CinematicFilms />
        <PortraitPhotography />
        <FamilyPhotography />
        <FashionPhotography />
        <ProductPhotography />
        <FoodPhotography />
        <ArchitecturePhotography />
        <CommercialPhotography />
        <DocumentaryPhotography />
        <PhotographyStyleLaboratory
          selectedStyle={selectedStyle}
          onSelectStyle={setSelectedStyle}
          onApplyToConsultation={applyToConsultation}
        />
        <LightingExplorer />
        <BeforeAfterEditing />
        <StudioCraftsmanship />
        <EquipmentAndStudio />
        <AlbumsAndPrints />
        <PhotographyWorkflow />
        <PhotographyPackages onApplyToConsultation={applyToConsultation} />
        <DeliverablesGuide />
        <CreativeTeam />
        <PrivacyAndLicensing />
        <RegionalCoverage />
        <WhyChooseLEO />
        <PhotographyJournal />
        <CompleteGallery />
        <ClientPerspectives />
        <PhotographyConsultation
          preferences={consultationPrefs}
          onChangePreferences={setConsultationPrefs}
          onResetPreferences={resetConsultation}
        />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
