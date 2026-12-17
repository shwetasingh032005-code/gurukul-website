import { usePageMeta } from "../hooks/usePageMeta";
import HeroSection from "../components/home/HeroSection";
import WelcomeSection from "../components/home/WelcomeSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import AcademicHighlights from "../components/home/AcademicHighlights";
import FacilitiesSection from "../components/home/FacilitiesSection";
import LearningApproach from "../components/home/LearningApproach";
import GallerySection from "../components/home/GallerySection";
import AdmissionCTA from "../components/home/AdmissionCTA";

export default function Home() {
  usePageMeta(
    "Gurukul Children Public School | English Medium School in Laheriasarai, Darbhanga",
    "Welcome to Gurukul Children Public School in Laheriasarai, Darbhanga. English Medium education following the CBSE Curriculum from Playgroup to Class VIII. Admissions Open 2026–27."
  );

  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <WhyChooseUs />
      <AcademicHighlights />
      <FacilitiesSection />
      <LearningApproach />
      <GallerySection />
      <AdmissionCTA />
    </>
  );
}
