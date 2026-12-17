import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { learningBeyondClassrooms } from "../../data/academics";

export default function LearningApproach() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-y border-[#E0E2F0]">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Holistic Growth"
            title="Learning Beyond Classrooms"
            description="We nurture every dimension of childhood through hands-on discovery, phonics, audio-visual exploration, performing arts, and compassionate values."
          />
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningBeyondClassrooms.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.06}>
              <article className="group h-full overflow-hidden rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] transition-all duration-300 hover:bg-white hover:shadow-lg hover:border-[#D6AD60]/60 flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-[#252B59]/90 px-3 py-1 text-xs font-semibold text-[#F5EBD4]">
                    {item.tag}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-[#252B59] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#25283D]/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
