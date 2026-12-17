import { images } from "../../assets/images";
import {
  BookMarked,
  Languages,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { academicStages } from "../../data/academics";
import { schoolInfo } from "../../data/schoolInfo";

export default function AcademicPrograms() {
  return (
    <>
      {/* Academic Introduction, CBSE Curriculum & English Medium */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E0E2F0]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <MotionReveal className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Academic Framework"
                title="Strong Foundations Through English Medium & CBSE Curriculum"
                align="left"
              />

              <p className="text-base sm:text-lg text-[#25283D]/90 leading-relaxed">
                At {schoolInfo.name}, academics are designed to inspire lasting
                curiosity rather than mechanical memorization. Our structured teaching
                journey from Playgroup to Class VIII builds confident reading, clear
                thinking, communication skills, and disciplined learning habits.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60]">
                    <BookMarked className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#252B59]">
                    CBSE Curriculum
                  </h3>
                  <p className="mt-1.5 text-sm text-[#25283D]/85 leading-relaxed">
                    A balanced, concept-focused syllabus structured on the CBSE
                    curriculum framework tailored for progressive mastery at each grade.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#E9EAF6]/70 border border-[#E0E2F0] p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60]">
                    <Languages className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#252B59]">
                    English Medium Education
                  </h3>
                  <p className="mt-1.5 text-sm text-[#25283D]/85 leading-relaxed">
                    Everyday classroom dialogue, phonics, storytelling, and writing
                    cultivate natural English fluency from the earliest years.
                  </p>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#E0E2F0] bg-[#F5F5FA] p-2.5 shadow-lg">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src={images.classroom}
                    alt="Students learning attentively in an English Medium classroom"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#252B59] px-5 py-3.5 text-white">
                  <div className="flex items-center gap-2.5 text-sm font-semibold">
                    <GraduationCap className="h-5 w-5 text-[#D6AD60]" />
                    <span>Classes Offered: {schoolInfo.classesOffered}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#F5EBD4]">
                    Session {schoolInfo.admissionSession}
                  </span>
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* Progressive Stages: Playgroup to Class VIII */}
      <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
        <Container>
          <MotionReveal>
            <SectionHeading
              eyebrow="Classes Offered"
              title="Playgroup to Class VIII — Learning Stages"
              description="Every developmental stage receives age-appropriate teaching methods, patient guidance, and structured subject depth."
            />
          </MotionReveal>

          <div className="mt-12 space-y-6">
            {academicStages.map((stage, idx) => (
              <MotionReveal key={stage.stage} delay={idx * 0.08}>
                <article className="overflow-hidden rounded-2xl bg-white border border-[#E0E2F0] shadow-xs grid grid-cols-1 lg:grid-cols-12">
                  {/* Stage Header Block */}
                  <div className="lg:col-span-4 bg-[#252B59] p-6 sm:p-8 text-white flex flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-full bg-[#D6AD60]/20 border border-[#D6AD60]/50 px-3 py-1 text-xs font-semibold text-[#F5EBD4]">
                        Stage 0{idx + 1}
                      </span>
                      <h3 className="mt-3 text-2xl font-bold text-white">
                        {stage.stage}
                      </h3>
                      <p className="mt-1 font-heading text-base font-semibold text-[#D6AD60]">
                        {stage.classes}
                      </p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-white/15 text-xs sm:text-sm text-[#E9EAF6]">
                      {stage.ageNote}
                    </p>
                  </div>

                  {/* Stage Details Block */}
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
                    <p className="text-sm sm:text-base text-[#25283D]/90 leading-relaxed mb-5">
                      {stage.summary}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {stage.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#25283D]"
                        >
                          <CheckCircle2 className="h-4.5 w-4.5 text-[#394477] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
