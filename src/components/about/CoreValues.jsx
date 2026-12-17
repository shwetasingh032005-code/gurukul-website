import {
  BookOpen,
  ShieldCheck,
  Palette,
  HeartHandshake,
  Heart,
  Sparkles,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";

const iconMap = {
  BookOpen,
  ShieldCheck,
  Palette,
  HeartHandshake,
  Heart,
  Sparkles,
};

export default function CoreValues() {
  return (
    <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Character & Culture"
            title="Our Core Values"
            description="Six foundational values shape every classroom interaction, playground game, and creative moment at Gurukul Children Public School."
          />
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {schoolInfo.coreValues.map((value, idx) => {
            const Icon = iconMap[value.icon] || Sparkles;
            return (
              <MotionReveal key={value.id} delay={idx * 0.06}>
                <article className="group h-full rounded-2xl bg-white border border-[#E0E2F0] p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#D6AD60]/70">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5EBD4] text-[#252B59] border border-[#D6AD60]/50 transition-colors group-hover:bg-[#252B59] group-hover:text-[#D6AD60]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#252B59]">{value.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#25283D]/85 leading-relaxed">
                    {value.description}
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
