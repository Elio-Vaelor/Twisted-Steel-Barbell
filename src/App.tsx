import { useCallback, useEffect, useState } from 'react';
import { FacilityItem, NAV_LINKS, PassOption } from './data/gymData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FacilitySection } from './components/FacilitySection';
import { ReviewsSection } from './components/ReviewsSection';
import { MembershipsSection } from './components/MembershipsSection';
import { Footer } from './components/Footer';
import { PassModal } from './components/PassModal';
import { FacilityDetailModal } from './components/FacilityDetailModal';

export default function App() {
  const [passModalOpen, setPassModalOpen] = useState(false);
  const [selectedPass, setSelectedPass] = useState<PassOption>('Free Day Pass');
  const [activeFacility, setActiveFacility] = useState<FacilityItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');

  const openPassModal = useCallback((selection: PassOption) => {
    setSelectedPass(selection);
    setPassModalOpen(true);
  }, []);

  const closePassModal = useCallback(() => {
    setPassModalOpen(false);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activeSection={activeSection} onOpenPassModal={openPassModal} />

      <main id="top" className="flex-1 flex flex-col">
        <HeroSection onOpenPassModal={openPassModal} />
        <FacilitySection onSelectFacility={setActiveFacility} />
        <ReviewsSection />
        <MembershipsSection onOpenPassModal={openPassModal} />
      </main>

      <Footer onOpenPassModal={openPassModal} />

      <PassModal
        isOpen={passModalOpen}
        selection={selectedPass}
        onChangeSelection={setSelectedPass}
        onClose={closePassModal}
      />

      <FacilityDetailModal
        item={activeFacility}
        onClose={() => setActiveFacility(null)}
        onClaimSession={openPassModal}
      />
    </div>
  );
}
