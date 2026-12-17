import { images } from "../../assets/images";
import { ArrowRight, MapPin, ShieldCheck, CalendarCheck, HeartHandshake } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";

const welcomeHighlights = [
  {
    icon: ShieldCheck,
    title: "24-Hour CCTV Monitored Campus",
    text: "Safe, well-supervised school campus giving families peace of mind.",
  },
  {
    icon: CalendarCheck,
    title: "Monthly Parent-Teacher Meetings",
    text: "Regular communication celebrating every milestone in your child's progress.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Care & Extra Support",
    text: "Special attention for learners who benefit from extra classroom guidance.",
  },
];

export default function WelcomeSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-y border-[#E0E2F0]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* School Building Image */}
          <MotionReveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-[#E0E2F0] shadow-lg bg-[#F5F5FA]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={images.schoolBuilding}
                    alt="Gurukul Children Public School welcoming campus building"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#252B59] px-5 py-3.5 text-white">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                    <MapPin className="h-4 w-4 text-[#D6AD60] shrink-0" />
                    <span>Kherajpur Road, Laheriasarai, Darbhanga</span>
                  </div>
                  <span className="rounded-full bg-[#D6AD60] px-3 py-0.5 text-xs font-bold font-heading text-[#252B59]">
                    Est. {schoolInfo.established}
                  </span>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Welcome Text Content */}
          <MotionReveal delay={0.1} className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Welcome to Our School"
              title="Welcome to Gurukul Children Public School"
              align="left"
            />

            <p className="text-base sm:text-lg text-[#25283D]/90 leading-relaxed">
              At Gurukul Children Public School, we believe that every child deserves an
              environment where curiosity is encouraged, learning is joyful and strong
              values are developed.
            </p>

            <p className="text-sm sm:text-base text-[#25283D]/80 leading-relaxed">
              Serving families across Laheriasarai and Darbhanga from{" "}
              <strong className="text-[#252B59] font-semibold">
                {schoolInfo.classesOffered}
              </strong>
              , our English Medium institution blends the structured{" "}
              <strong className="text-[#252B59] font-semibold">
                {schoolInfo.curriculum}
              </strong>{" "}
              with activity-based exploration, creative arts, smart classrooms, and warm
              personal mentorship.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              {welcomeHighlights.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-xl bg-[#F5F5FA] border border-[#E0E2F0] p-4"
                >
                  <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9EAF6] text-[#252B59]">
                    <Icon className="h-4.5 w-4.5 text-[#394477]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#252B59] leading-snug">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs text-[#25283D]/80 leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button to="/about" variant="primary">
                <span>Read More About Us</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
