import {
  Languages,
  BookMarked,
  Layers,
  Puzzle,
  ArrowRight,
  Clock,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import MotionReveal from "../common/MotionReveal";
import { academicHighlights } from "../../data/academics";
import { schoolInfo } from "../../data/schoolInfo";

const iconMap = {
  Languages,
  BookMarked,
  Layers,
  Puzzle,
};

export default function AcademicHighlights() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-y border-[#E0E2F0]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Panel: Academic Summary & Age Criteria Highlight */}
          <MotionReveal className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Academic Foundation"
              title="Structured Learning From Playgroup to Class VIII"
              description="Our academic framework combines clear English Medium instruction and the CBSE Curriculum with joyful, age-appropriate activities."
              align="left"
            />

            <div className="rounded-2xl bg-[#252B59] p-6 sm:p-7 text-white shadow-md border-t-4 border-[#D6AD60]">
              <div className="flex items-center gap-2 text-[#D6AD60] text-xs font-semibold uppercase tracking-widest mb-3">
                <Clock className="h-4 w-4" />
                <span>Early Years Age Criteria</span>
              </div>

              <div className="space-y-3">
                {schoolInfo.ageCriteria.map((item) => (
                  <div
                    key={item.level}
                    className="flex items-center justify-between gap-4 rounded-xl bg-white/10 border border-white/15 px-4 py-3"
                  >
                    <span className="font-heading font-semibold text-white text-sm sm:text-base">
                      {item.level}
                    </span>
                    <span className="rounded-full bg-[#D6AD60] px-3 py-1 text-xs font-bold font-heading text-[#252B59]">
                      {item.ageRange}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-[#E9EAF6]/85 leading-relaxed">
                Admissions are open from Playgroup through Class VIII for Session{" "}
                {schoolInfo.admissionSession}. Contact the school office for details on
                other classes.
              </p>

              <div className="mt-5">
                <Button to="/academics" variant="secondary" size="sm" className="w-full sm:w-auto">
                  <span>Explore Academics</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </MotionReveal>

          {/* Right Panel: Four Academic Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {academicHighlights.map((item, idx) => {
              const Icon = iconMap[item.icon] || BookMarked;
              return (
                <MotionReveal key={item.id} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-6 transition-all duration-300 hover:bg-white hover:shadow-md hover:border-[#D6AD60]/60">
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#394477]">
                          {item.subtitle}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#252B59]">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-[#25283D]/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
