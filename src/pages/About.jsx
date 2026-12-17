import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/common/PageHero";
import SchoolOverview from "../components/about/SchoolOverview";
import VisionMission from "../components/about/VisionMission";
import LearningPhilosophy from "../components/about/LearningPhilosophy";
import CoreValues from "../components/about/CoreValues";
import WhyChooseUs from "../components/home/WhyChooseUs";
import AdmissionCTA from "../components/home/AdmissionCTA";
import { schoolInfo } from "../data/schoolInfo";

export default function About() {
  usePageMeta(
    "About Us | Gurukul Children Public School, Laheriasarai, Darbhanga",
    "Learn about Gurukul Children Public School (Est. 2025) in Laheriasarai, Darbhanga — our story, educational philosophy, core values, and commitment to joyful CBSE curriculum learning."
  );

  return (
    <>
      <PageHero
        badge={`Established ${schoolInfo.established}`}
        title="About Gurukul Children Public School"
        description="A nurturing English Medium school in Laheriasarai, Darbhanga dedicated to building strong academic foundations, creativity, care, and lasting values from Playgroup to Class VIII."
        breadcrumbItems={[{ label: "About Us" }]}
        highlights={[
          schoolInfo.schoolType,
          schoolInfo.curriculum,
          schoolInfo.classesOffered,
        ]}
      />
      <SchoolOverview />
      <VisionMission />
      <LearningPhilosophy />
      <CoreValues />
      <WhyChooseUs />
      <AdmissionCTA
        title="Discover a Nurturing School Community"
        description="Visit our campus in Laheriasarai, Darbhanga or reach out to our team to learn how Gurukul Children Public School supports your child's growth."
      />
    </>
  );
}
