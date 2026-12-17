import { Eye, Compass, Info } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";

export default function VisionMission() {
  return (
    <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Guiding Direction"
            title="Proposed Vision & Mission"
            description="Our educational direction centers on holistic growth, intellectual curiosity, personal care, and strong character development."
          />
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Proposed Vision */}
          <MotionReveal>
            <article className="h-full rounded-2xl bg-white border border-[#E0E2F0] p-7 sm:p-9 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-1.5 bg-[#252B59]"
              />
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#E9EAF6] text-[#252B59]">
                    <Eye className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#F5EBD4] border border-[#D6AD60]/60 px-3.5 py-1 text-xs font-semibold text-[#252B59]">
                    {schoolInfo.proposedVision.label}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#252B59] mb-4">
                  Our Proposed Vision
                </h3>

                <blockquote className="text-base sm:text-lg font-medium text-[#25283D] leading-relaxed border-l-4 border-[#D6AD60] pl-4">
                  &ldquo;{schoolInfo.proposedVision.statement}&rdquo;
                </blockquote>
              </div>

              <p className="mt-6 pt-4 border-t border-[#E0E2F0] flex items-start gap-2 text-xs text-[#25283D]/75">
                <Info className="h-4 w-4 text-[#394477] shrink-0 mt-0.5" />
                <span>{schoolInfo.proposedVision.note}</span>
              </p>
            </article>
          </MotionReveal>

          {/* Proposed Mission */}
          <MotionReveal delay={0.1}>
            <article className="h-full rounded-2xl bg-[#252B59] text-white border border-[#252B59] p-7 sm:p-9 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-1.5 bg-[#D6AD60]"
              />
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-white/10 text-[#D6AD60]">
                    <Compass className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#D6AD60]/20 border border-[#D6AD60]/60 px-3.5 py-1 text-xs font-semibold text-[#F5EBD4]">
                    {schoolInfo.proposedMission.label}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  Our Proposed Mission
                </h3>

                <blockquote className="text-base sm:text-lg font-medium text-[#F5F5FA] leading-relaxed border-l-4 border-[#D6AD60] pl-4">
                  &ldquo;{schoolInfo.proposedMission.statement}&rdquo;
                </blockquote>
              </div>

              <p className="mt-6 pt-4 border-t border-white/15 flex items-start gap-2 text-xs text-[#E9EAF6]/85">
                <Info className="h-4 w-4 text-[#D6AD60] shrink-0 mt-0.5" />
                <span>{schoolInfo.proposedMission.note}</span>
              </p>
            </article>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
