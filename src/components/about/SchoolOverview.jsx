import { images } from "../../assets/images";
import { CheckCircle2, MapPin, Calendar, BookOpen, MessageSquareQuote } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";

const storyHighlights = [
  "Established in 2025 to bring caring, quality English Medium schooling to families in Laheriasarai, Darbhanga.",
  "Structured classes from Playgroup to Class VIII following the CBSE Curriculum.",
  "Guided by trained, dedicated educators focused on strong foundations and personal development.",
  "Safe, 24-hour CCTV monitored campus paired with modern classrooms, smart learning, and co-curricular arts.",
];

export default function SchoolOverview() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E0E2F0]">
      <Container>
        {/* About Our School & Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <MotionReveal className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About Our School"
              title="Nurturing Curious Minds With Care, Discipline & Values"
              align="left"
            />

            <p className="text-base sm:text-lg text-[#25283D]/90 leading-relaxed">
              <strong>{schoolInfo.name}</strong> was established in{" "}
              <strong>{schoolInfo.established}</strong> with a heartfelt commitment to
              providing meaningful, joyful, and value-based education for children in
              Laheriasarai, Darbhanga, Bihar.
            </p>

            <div className="rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-6">
              <h3 className="text-lg font-bold text-[#252B59] mb-3 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#D6AD60]" />
                <span>Our Story</span>
              </h3>
              <p className="text-sm sm:text-base text-[#25283D]/85 leading-relaxed">
                Inspired by the timeless Gurukul ethos of respectful mentorship and
                modern classroom innovation, we set out to create a welcoming neighbourhood
                school where children from Playgroup to Class VIII feel safe, valued, and
                excited to learn every single morning. We believe education is truly the
                passport to a confident future.
              </p>
            </div>

            <ul className="space-y-3 pt-1">
              {storyHighlights.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#25283D]/90">
                  <CheckCircle2 className="h-5 w-5 text-[#394477] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#E0E2F0] shadow-lg bg-[#F5F5FA]">
                <div className="aspect-[16/11] overflow-hidden">
                  <img
                    src={images.schoolBuilding}
                    alt="Gurukul Children Public School building in Laheriasarai, Darbhanga"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 divide-x divide-[#E0E2F0] bg-[#F5F5FA] px-4 py-4">
                  <div className="pr-3 flex items-center gap-2.5">
                    <Calendar className="h-5 w-5 text-[#D6AD60] shrink-0" />
                    <div>
                      <span className="block text-xs text-[#394477] font-semibold">
                        Established
                      </span>
                      <span className="font-heading text-sm font-bold text-[#252B59]">
                        Year {schoolInfo.established}
                      </span>
                    </div>
                  </div>
                  <div className="pl-4 flex items-center gap-2.5">
                    <MapPin className="h-5 w-5 text-[#D6AD60] shrink-0" />
                    <div>
                      <span className="block text-xs text-[#394477] font-semibold">
                        Campus Location
                      </span>
                      <span className="font-heading text-sm font-bold text-[#252B59]">
                        Laheriasarai, Darbhanga
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tasteful Placeholder for Principal's Message (per guidelines: never invent name/quote) */}
              <div className="rounded-2xl bg-[#E9EAF6]/70 border border-dashed border-[#394477]/50 p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60]">
                    <MessageSquareQuote className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#252B59]">
                        Message from School Leadership
                      </h3>
                      <span className="rounded-full bg-[#F5EBD4] border border-[#D6AD60]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[#252B59]">
                        Placeholder Section
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#25283D]/80 leading-relaxed italic">
                      This space is reserved for an official message from the Principal /
                      School Management of {schoolInfo.name}, to be updated upon final
                      confirmation by school authorities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
