import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/common/PageHero";
import AcademicPrograms from "../components/academics/AcademicPrograms";
import LearningApproach from "../components/academics/LearningApproach";
import FacilitiesGrid from "../components/academics/FacilitiesGrid";
import AdmissionCTA from "../components/home/AdmissionCTA";
import { schoolInfo } from "../data/schoolInfo";

export default function Academics() {
  usePageMeta(
    "Academics & Facilities | Gurukul Children Public School, Darbhanga",
    "Explore the CBSE Curriculum, English Medium education (Playgroup to Class VIII), Smart Classes, Computer Lab, Music & Art, Playground, Transportation, and 24-Hour CCTV Surveillance at Gurukul Children Public School."
  );

  return (
    <>
      <PageHero
        badge="Academics & Campus Facilities"
        title="Academics, Activities & Modern Facilities"
        description="Discover how our CBSE Curriculum, activity-based teaching, smart and computer classes, creative arts, playground, transport, and caring teachers support every child's complete growth."
        breadcrumbItems={[{ label: "Academics & Facilities" }]}
        highlights={[
          schoolInfo.classesOffered,
          "Smart & Computer Classes",
          "24-Hour CCTV Surveillance",
          "Monthly PTMs",
        ]}
      />
      <AcademicPrograms />
      <LearningApproach />
      <FacilitiesGrid />
      <AdmissionCTA
        title="Ready to Begin Your Child's Learning Journey?"
        description="Explore admissions for Session 2026–27 from Playgroup to Class VIII and connect directly with our admissions team."
      />
    </>
  );
}
