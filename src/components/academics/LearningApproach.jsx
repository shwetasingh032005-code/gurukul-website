import { images } from "../../assets/images";
import {
  Puzzle,
  MonitorPlay,
  Laptop,
  Music,
  Palette,
  Trophy,
  CheckCircle2,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";

const earlyLearningSkills = [
  "Activity & story-based classroom sessions",
  "Basic pattern recognition & logical sequencing",
  "Identification of everyday objects and shapes",
  "Matching and sorting objects for cognitive clarity",
  "Letter and sound recognition (early phonics)",
  "Sharing & caring activities and understanding surroundings",
];

export default function LearningApproach() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-y border-[#E0E2F0]">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Pedagogy & Enrichment"
            title="Modern Teaching & Co-Curricular Excellence"
            description="Combining hands-on early learning, interactive smart classrooms, computer education, creative arts, and active outdoor sports."
          />
        </MotionReveal>

        <div className="mt-14 space-y-16">
          {/* Row 1: Activity-Based Early Learning (Image Left, Text Right) */}
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#E0E2F0] shadow-md aspect-[16/11]">
                  <img
                    src={images.teacherStudents}
                    alt="Children engaged in activity-based shape and letter learning with their teacher"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F5EBD4] px-3.5 py-1 text-xs font-semibold text-[#252B59]">
                  <Puzzle className="h-4 w-4 text-[#D6AD60]" />
                  <span>Foundational & Primary Pedagogy</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#252B59]">
                  Activity-Based & Story-Driven Learning
                </h3>
                <p className="text-sm sm:text-base text-[#25283D]/85 leading-relaxed">
                  Young learners thrive when they can touch, explore, match, listen, and
                  participate actively. Our teachers transform foundational concepts into
                  joyful daily discovery exercises that foster natural understanding.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {earlyLearningSkills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-[#25283D]"
                    >
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#394477] shrink-0 mt-0.5" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionReveal>

          {/* Row 2: Audio-Visual, Smart Classes & Computer Classes (Text Left, Dual Visual Right) */}
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E9EAF6] px-3.5 py-1 text-xs font-semibold text-[#252B59]">
                  <MonitorPlay className="h-4 w-4 text-[#394477]" />
                  <span>Digital & Visual Education</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#252B59]">
                  Audio-Visual Learning, Smart Classes & Computer Education
                </h3>
                <p className="text-sm sm:text-base text-[#25283D]/85 leading-relaxed">
                  Interactive visual explanations help students understand complex topics
                  with clarity and excitement while practical computer classes prepare
                  them for a digital world.
                </p>

                <div className="space-y-3.5 pt-1">
                  <div className="flex items-start gap-4 rounded-xl bg-[#F5F5FA] border border-[#E0E2F0] p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#252B59] text-[#D6AD60]">
                      <MonitorPlay className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#252B59]">
                        Smart Classes & Audio-Visual Learning
                      </h4>
                      <p className="mt-1 text-sm text-[#25283D]/85">
                        Visual demonstrations, rhymes, concept animations, and audio-visual
                        sessions strengthen comprehension and student attention.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-xl bg-[#F5F5FA] border border-[#E0E2F0] p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#252B59] text-[#D6AD60]">
                      <Laptop className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#252B59]">
                        Dedicated Computer Classes
                      </h4>
                      <p className="mt-1 text-sm text-[#25283D]/85">
                        Hands-on computer learning sessions guide students through
                        foundational computer skills, digital familiarity, and responsible
                        technology usage.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-2xl border border-[#E0E2F0] shadow-md aspect-[4/3] sm:aspect-[4/5]">
                  <img
                    src={images.smartClass}
                    alt="Interactive smart class audio-visual teaching session"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#E0E2F0] shadow-md aspect-[4/3] sm:aspect-[4/5]">
                  <img
                    src={images.computerClass}
                    alt="Students practicing computer skills in the school computer lab"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Row 3: Music, Art, Dance & Outdoor Sports */}
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 pt-2">
              {/* Music, Art & Dance */}
              <article className="overflow-hidden rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] flex flex-col">
                <div className="grid grid-cols-2 gap-1 bg-white">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={images.musicDance}
                      alt="Students participating in music and cultural dance class"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={images.artAndCraft}
                      alt="Students creating colourful artwork and paper crafts"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-6 sm:p-7 flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60]">
                      <Music className="h-5 w-5" />
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5EBD4] text-[#252B59] border border-[#D6AD60]/50">
                      <Palette className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#252B59] mb-2">
                    Music, Art & Dance Education
                  </h3>
                  <p className="text-sm sm:text-base text-[#25283D]/85 leading-relaxed">
                    Structured opportunities in vocal and instrumental music, creative art
                    and craft, and cultural dance nurture aesthetic appreciation,
                    coordination, self-expression, and stage confidence in every child.
                  </p>
                </div>
              </article>

              {/* Sports & Playground */}
              <article className="overflow-hidden rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] flex flex-col">
                <div className="aspect-[8/3] overflow-hidden bg-white">
                  <img
                    src={images.playground}
                    alt="Children playing joyful outdoor games on the school playground"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60]">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#252B59] mb-2">
                    Sports & Outdoor Playground
                  </h3>
                  <p className="text-sm sm:text-base text-[#25283D]/85 leading-relaxed">
                    Active outdoor play and organized sports sessions encourage physical
                    fitness, team spirit, resilience, and cheerful friendships—ensuring a
                    healthy balance between classroom learning and energetic movement.
                  </p>
                </div>
              </article>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
