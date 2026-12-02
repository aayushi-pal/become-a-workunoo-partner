import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkunooPlatformSection from './components/WorkunooPlatformSection';
import BenefitsSection from './components/BenefitsSection';
import PartnerRoleSection from './components/PartnerRoleSection';
import QualityCommitmentSection from './components/QualityCommitmentSection';
import RoadmapSection from './components/RoadmapSection';
import PricingSection from './components/PricingSection';
import PartnerCtaSection from './components/PartnerCtaSection';
import FooterSection from './components/FooterSection';
import LandingModals, { type ModalKind } from './components/LandingModals';
import type { PartnerTierId } from './data/partnerData';

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [selectedTier, setSelectedTier] = useState<PartnerTierId>('verified');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#081B33]">
        <Navbar onOpenModal={setActiveModal} activeNav="become-a-partner" />

        <main className="flex-1">
          <HeroSection onOpenModal={setActiveModal} />
          <WorkunooPlatformSection onOpenModal={setActiveModal} />
          <BenefitsSection onOpenModal={setActiveModal} />
          <PartnerRoleSection />
          <QualityCommitmentSection onOpenModal={setActiveModal} />
          <RoadmapSection />
          <PricingSection onOpenModal={setActiveModal} onSelectTier={setSelectedTier} />
          <PartnerCtaSection onOpenModal={setActiveModal} />
        </main>

        <FooterSection onOpenModal={setActiveModal} />

        <LandingModals
          activeModal={activeModal}
          onClose={() => setActiveModal(null)}
          onOpenModal={setActiveModal}
          selectedTier={selectedTier}
          onSelectTier={setSelectedTier}
        />
      </div>
    </MotionConfig>
  );
}
