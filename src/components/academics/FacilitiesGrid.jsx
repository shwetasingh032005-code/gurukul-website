import { images } from "../../assets/images";
import {
  Bus,
  Camera,
  CalendarCheck,
  HandHeart,
  ShieldCheck,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { parentAndStudentSupport } from "../../data/facilities";

const supportIcons = {
  CalendarCheck,
  HandHeart,
  ShieldCheck,
};

export default function FacilitiesGrid() {
  return (
    <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Safety, Transport & Student Care"
            title="Dependable Campus Facilities & Personal Support"
            description="Parent peace of mind is at the heart of our school operations—from safe commuting and continuous CCTV monitoring to monthly PTMs and extra learning support."
          />
        </MotionReveal>

        {/* Transport & 24-Hour CCTV Feature Showcase */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
          <MotionReveal>
            <div className="h-full overflow-hidden rounded-2xl bg-white border border-[#E0E2F0] shadow-sm flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={images.schoolTransport}
                  alt="Safe yellow school bus for student transportation"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F5EBD4] px-3 py-1 text-xs font-semibold text-[#252B59]">
                  <Bus className="h-4 w-4 text-[#D6AD60]" />
                  <span>Safe Daily Commute</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#252B59] mb-2">
                  Transportation Facility
                </h3>
                <p className="text-sm sm:text-base text-[#25283D]/85 leading-relaxed">
                  Our reliable school transport service makes daily commuting comfortable
                  and orderly for students travelling from nearby neighbourhoods across
                  Laheriasarai and Darbhanga. Contact the school office to confirm
                  applicable routes.
                </p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <div className="h-full overflow-hidden rounded-2xl bg-[#252B59] text-white border border-[#252B59] shadow-sm flex flex-col justify-between">
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={images.schoolBuilding}
                  alt="Gurukul Children Public School campus protected by 24-hour CCTV surveillance"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#252B59]/92 border border-[#D6AD60] px-3.5 py-1.5 text-xs font-semibold text-[#F5EBD4]">
                  <Camera className="h-4 w-4 text-[#D6AD60]" />
                  <span>24-Hour Campus Surveillance</span>
                </div>
              </div>
              <div className="p-6 sm:p-7 flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  24-Hour CCTV Surveillance
                </h3>
                <p className="text-sm sm:text-base text-[#E9EAF6] leading-relaxed">
                  Student safety is never compromised. Round-the-clock CCTV monitoring
                  across campus areas supports a disciplined, secure, and attentive school
                  environment throughout every academic day.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* Monthly PTMs, Special Support & Proper Care Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {parentAndStudentSupport.map((item, idx) => {
            const Icon = supportIcons[item.icon] || ShieldCheck;
            return (
              <MotionReveal key={item.id} delay={idx * 0.08}>
                <article className="h-full rounded-2xl bg-white border border-[#E0E2F0] p-6 sm:p-7 shadow-xs">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9EAF6] text-[#252B59]">
                    <Icon className="h-6 w-6 text-[#394477]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#252B59] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#25283D]/85 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
