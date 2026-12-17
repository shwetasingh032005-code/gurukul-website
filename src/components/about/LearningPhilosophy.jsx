import { images } from "../../assets/images";
import { Sparkles, Users, Headphones, HeartHandshake } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";

const philosophyPillars = [
  {
    icon: Sparkles,
    title: "Joyful Activity & Story-Based Learning",
    description:
      "Young children grasp concepts naturally when lessons involve stories, shapes, patterns, sorting games, and joyful hands-on participation.",
  },
  {
    icon: Headphones,
    title: "Audio-Visual & Smart Classroom Clarity",
    description:
      "Audio-visual aids and smart classes reinforce classroom explanations so visual and auditory learners engage deeply with every topic.",
  },
  {
    icon: HeartHandshake,
    title: "Individual Support for Every Pace",
    description:
      "Recognizing that every child learns at a unique rhythm, our teachers provide special care and additional support to learners who need extra practice.",
  },
  {
    icon: Users,
    title: "Active Parent-School Partnership",
    description:
      "Through monthly Parent-Teacher Meetings, families and educators work closely together to celebrate achievements and guide ongoing improvement.",
  },
];

export default function LearningPhilosophy() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-y border-[#E0E2F0]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Framed Dual Image Composition */}
          <MotionReveal className="lg:col-span-5">
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#E0E2F0] shadow-md">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={images.teacherStudents}
                    alt="Teacher nurturing young children during an early learning activity"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-xl border border-[#E0E2F0] shadow-xs aspect-[4/3]">
                  <img
                    src={images.artAndCraft}
                    alt="Children enjoying creative drawing and painting activities"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-[#E0E2F0] shadow-xs aspect-[4/3]">
                  <img
                    src={images.musicDance}
                    alt="Students practicing music and dance in class"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right Philosophy & Approach */}
          <MotionReveal delay={0.1} className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Educational Philosophy"
              title="Our Learning Approach: Balancing Strong Academics With Joyful Childhood"
              description="We believe a child blossoms brightest when academic clarity is paired with warmth, creative expression, outdoor play, and steady guidance."
              align="left"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {philosophyPillars.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-5 transition-colors duration-200 hover:bg-[#E9EAF6]/60"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#252B59] text-[#D6AD60]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#252B59] mb-1.5">{title}</h3>
                  <p className="text-sm text-[#25283D]/85 leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
