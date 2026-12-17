import { GraduationCap, Users, BookOpenCheck, Music } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { whyChooseUsItems } from "../../data/academics";

const iconMap = {
  GraduationCap,
  Users,
  BookOpenCheck,
  Music,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Our Commitment"
            title="Why Parents Choose Gurukul"
            description="Every detail of our school environment is thoughtfully shaped to help children grow academically, creatively, and emotionally with confidence."
          />
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUsItems.map((item, index) => {
            const Icon = iconMap[item.icon] || GraduationCap;
            return (
              <MotionReveal key={item.id} delay={index * 0.08}>
                <article className="group h-full rounded-2xl bg-white border border-[#E0E2F0] p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#D6AD60]/70">
                  <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-xl bg-[#F5EBD4] text-[#252B59] border border-[#D6AD60]/40 transition-colors duration-300 group-hover:bg-[#252B59] group-hover:text-[#D6AD60]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-lg font-bold text-[#252B59] mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#25283D]/85 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-5 h-0.5 w-10 rounded-full bg-[#D6AD60]/60 transition-all duration-300 group-hover:w-16 group-hover:bg-[#D6AD60]" />
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
