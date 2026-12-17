import {
  FileText,
  PhoneCall,
  Building2,
  ClipboardCheck,
  Info,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Submit an Admission Enquiry",
    description:
      "Fill out the online admission enquiry form below to share your child's details directly with our team via WhatsApp.",
  },
  {
    number: "02",
    icon: PhoneCall,
    title: "Contact the School",
    description:
      "Speak with our admissions desk over phone or WhatsApp for initial guidance regarding classes, timings, and registration.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Visit the School Campus",
    description:
      "Visit our campus on Kherajpur Road, Laheriasarai, Darbhanga with your child to tour classrooms and get full details.",
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Complete Admission With School",
    description:
      "Follow the official registration and admission steps confirmed directly by the school administration.",
  },
];

export default function AdmissionProcess() {
  return (
    <section className="bg-[#F5F5FA] py-16 sm:py-20">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Step-by-Step Guide"
            title="Simple Admission Enquiry Process"
            description="A clear, parent-friendly pathway to learn about Gurukul Children Public School and connect with our admissions team."
          />
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <MotionReveal key={step.number} delay={idx * 0.08}>
                <article className="relative h-full rounded-2xl bg-white border border-[#E0E2F0] p-6 shadow-xs flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-heading text-2xl font-extrabold text-[#D6AD60]/70">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#252B59] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#25283D]/85 leading-relaxed">
                    {step.description}
                  </p>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        <MotionReveal delay={0.15}>
          <div className="mt-8 mx-auto max-w-3xl rounded-xl bg-white border border-[#D6AD60]/60 px-5 py-4 flex items-start gap-3 text-sm text-[#25283D]">
            <Info className="h-5 w-5 text-[#252B59] shrink-0 mt-0.5" />
            <p>
              <strong>Important Note:</strong> Submitting an online enquiry initiates
              direct communication with the school via WhatsApp. Final admission
              procedure, registration formalities, and confirmation are provided directly
              by the school administration upon contact or campus visit.
            </p>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
