import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/common/PageHero";
import AgeCriteria from "../components/admissions/AgeCriteria";
import AdmissionProcess from "../components/admissions/AdmissionProcess";
import AdmissionForm from "../components/admissions/AdmissionForm";
import { schoolInfo } from "../data/schoolInfo";

export default function Admissions() {
  usePageMeta(
    "Admissions Open 2026–27 | Gurukul Children Public School, Darbhanga",
    "Admissions Open 2026–27 at Gurukul Children Public School, Laheriasarai, Darbhanga for Playgroup to Class VIII. Check Playway & Kindergarten age criteria and submit a WhatsApp admission enquiry."
  );

  return (
    <>
      <PageHero
        badge={`Session ${schoolInfo.admissionSession}`}
        title={`Admissions Open ${schoolInfo.admissionSession}`}
        description="Take the first step towards your child's bright future at Gurukul Children Public School."
        breadcrumbItems={[{ label: "Admissions" }]}
        highlights={[
          schoolInfo.classesOffered,
          "Playway: 2 – 3.5 Years",
          "Kindergarten: 3.5 – 5 Years",
          "WhatsApp Enquiry Support",
        ]}
      />
      <AgeCriteria />
      <AdmissionProcess />
      <AdmissionForm />
    </>
  );
}
