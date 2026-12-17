import { GraduationCap, CalendarClock, Info, CheckCircle2 } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";

export default function AgeCriteria() {
  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E0E2F0]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Classes Offered Card */}
          <MotionReveal className="lg:col-span-5 flex flex-col">
            <div className="h-full rounded-2xl bg-[#252B59] text-white p-7 sm:p-8 shadow-md border-t-4 border-[#D6AD60] flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#D6AD60]/50 px-3.5 py-1 text-xs font-semibold text-[#F5EBD4]">
                  <GraduationCap className="h-4 w-4 text-[#D6AD60]" />
                  <span>Session {schoolInfo.admissionSession}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Classes Offered
                </h2>
                <p className="mt-3 text-lg font-heading font-semibold text-[#D6AD60]">
                  {schoolInfo.classesOffered}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#E9EAF6] leading-relaxed">
                  Admissions are open for {schoolInfo.schoolType} classes following the{" "}
                  {schoolInfo.curriculum} from early foundational years through middle
                  school.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {[
                    "Playway / Playgroup",
                    "Kindergarten",
                    "Primary (Class I – V)",
                    "Middle (Class VI – VIII)",
                  ].map((level) => (
                    <div
                      key={level}
                      className="flex items-center gap-2 rounded-lg bg-white/10 border border-white/15 px-3 py-2 text-xs sm:text-sm font-medium text-[#F5F5FA]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D6AD60] shrink-0" />
                      <span>{level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-white/15 text-xs text-[#E9EAF6]/85">
                Please contact the school office directly to confirm seat availability
                and admission details for your child&apos;s specific class.
              </p>
            </div>
          </MotionReveal>

          {/* Age Criteria Section */}
          <MotionReveal delay={0.1} className="lg:col-span-7 flex flex-col justify-between">
            <div className="h-full rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <SectionHeading
                  eyebrow="Eligibility Information"
                  title="Early Years Age Criteria"
                  description="As per official school guidelines for our foundational early-learning wing:"
                  align="left"
                />

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {schoolInfo.ageCriteria.map((item) => (
                    <div
                      key={item.level}
                      className="rounded-2xl bg-white border border-[#E0E2F0] p-6 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5EBD4] text-[#252B59]">
                          <CalendarClock className="h-5 w-5 text-[#252B59]" />
                        </span>
                        <span className="rounded-full bg-[#252B59] px-3.5 py-1 text-xs font-bold font-heading text-[#F5EBD4]">
                          {item.ageRange}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-[#252B59] mb-2">
                        {item.level}
                      </h3>
                      <p className="text-sm text-[#25283D]/85 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#E9EAF6] border border-[#E0E2F0] p-4 text-xs sm:text-sm text-[#25283D]">
                <Info className="h-5 w-5 text-[#252B59] shrink-0 mt-0.5" />
                <p>
                  For age guidelines and class placement details for{" "}
                  <strong>Classes I to VIII</strong>, parents are requested to contact the
                  school office or submit an enquiry below. Final eligibility and class
                  placement are confirmed by the school.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
