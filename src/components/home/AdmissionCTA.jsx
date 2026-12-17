import { ArrowRight, Phone, Sparkles } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";

export default function AdmissionCTA({
  title = "Give Your Child a Bright Future",
  description = "Join Gurukul Children Public School and let your child begin a journey of learning, creativity and growth.",
}) {
  return (
    <section className="relative overflow-hidden bg-[#252B59] py-16 sm:py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, #D6AD60 0%, transparent 40%), radial-gradient(circle at 85% 80%, #394477 0%, transparent 45%)",
        }}
      />

      <Container className="relative z-10">
        <MotionReveal>
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#D6AD60]/40 bg-white/6 backdrop-blur-xs px-6 py-10 sm:px-12 sm:py-14 text-center shadow-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#D6AD60]/20 border border-[#D6AD60]/50 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#F5EBD4]">
              <Sparkles className="h-4 w-4 text-[#D6AD60]" />
              <span>
                Admissions Open {schoolInfo.admissionSession} • {schoolInfo.classesOffered}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white tracking-tight">
              {title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[#E9EAF6] leading-relaxed">
              {description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/admissions" variant="secondary" size="lg">
                <span>Enquire for Admission</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={`tel:${schoolInfo.contact.phone}`}
                variant="outlineLight"
                size="lg"
              >
                <Phone className="h-4 w-4 text-[#D6AD60]" />
                <span>Call {schoolInfo.contact.phone}</span>
              </Button>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
