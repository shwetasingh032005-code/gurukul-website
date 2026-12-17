import {
  School,
  MonitorPlay,
  Laptop,
  Trophy,
  Bus,
  Camera,
  ArrowRight,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import MotionReveal from "../common/MotionReveal";
import { coreFacilities } from "../../data/facilities";

const iconMap = {
  School,
  MonitorPlay,
  Laptop,
  Trophy,
  Bus,
  Camera,
};

export default function FacilitiesSection() {
  return (
    <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <MotionReveal>
            <SectionHeading
              eyebrow="Campus & Care"
              title="Our Facilities"
              description="Thoughtfully equipped classrooms, digital learning spaces, outdoor sports, dependable transport, and round-the-clock safety monitoring."
              align="left"
            />
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Button to="/academics" variant="outline" size="sm">
              <span>View All Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </MotionReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {coreFacilities.map((facility, idx) => {
            const Icon = iconMap[facility.icon] || School;
            return (
              <MotionReveal key={facility.id} delay={idx * 0.06}>
                <article className="group h-full overflow-hidden rounded-2xl bg-white border border-[#E0E2F0] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#D6AD60]/60 flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E9EAF6]">
                    <img
                      src={facility.image}
                      alt={facility.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-xs font-semibold text-[#252B59] shadow-xs border border-[#E0E2F0]">
                      <Icon className="h-3.5 w-3.5 text-[#D6AD60]" />
                      <span>{facility.category}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-[#252B59] mb-2">
                      {facility.title}
                    </h3>
                    <p className="text-sm text-[#25283D]/85 leading-relaxed">
                      {facility.shortDescription}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
