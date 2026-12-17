import { images } from "../../assets/images";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import { schoolInfo } from "../../data/schoolInfo";

const heroHighlights = [
  { label: "English Medium", icon: BookOpen },
  { label: "CBSE Curriculum", icon: CheckCircle2 },
  { label: "Playgroup to Class VIII", icon: GraduationCap },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F5F5FA] py-12 sm:py-16 lg:py-22">
      {/* Soft architectural background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#E9EAF6]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#F5EBD4]/80"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5EBD4] border border-[#D6AD60] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#252B59]">
              <Sparkles className="h-4 w-4 text-[#D6AD60]" />
              <span>Admissions Open {schoolInfo.admissionSession}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-extrabold text-[#252B59] leading-[1.16] tracking-tight">
              Building Bright Futures Through{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Quality Education</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#D6AD60]/35 rounded-sm -z-0"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#25283D]/90 leading-relaxed max-w-xl">
              At Gurukul Children Public School, we nurture young minds through quality
              education, creativity, care and values to prepare every child for a
              brighter future.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Button to="/admissions" variant="primary" size="lg">
                <span>Apply for Admission</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/about" variant="outline" size="lg">
                <span>Explore Our School</span>
              </Button>
            </div>

            {/* Key Highlights */}
            <div className="pt-4 border-t border-[#E0E2F0]">
              <div className="flex flex-wrap gap-3">
                {heroHighlights.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#E0E2F0] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#252B59] shadow-2xs"
                  >
                    <Icon className="h-4 w-4 text-[#D6AD60] shrink-0" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Framed Hero Photograph */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Decorative Gold Frame Offset */}
              <div
                aria-hidden="true"
                className="absolute -top-3.5 -right-3.5 sm:-top-4 sm:-right-4 h-full w-full rounded-3xl border-2 border-[#D6AD60] pointer-events-none"
              />
              {/* Subtle Forest Green Corner Accent */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-24 w-24 rounded-2xl bg-[#252B59]/12 pointer-events-none"
              />

              {/* Rounded Image Container */}
              <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-xl border border-[#E0E2F0]">
                <div className="overflow-hidden rounded-2xl aspect-[4/3]">
                  <img
                    src={images.heroSchool}
                    alt="Happy students learning with a caring teacher at Gurukul Children Public School"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Floating Admission Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 flex items-center gap-3.5 rounded-2xl bg-[#252B59] text-white px-5 py-3.5 shadow-xl border-2 border-[#D6AD60]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D6AD60] text-[#252B59] font-heading font-extrabold text-sm">
                  26–27
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-white leading-tight">
                    Admissions Open {schoolInfo.admissionSession}
                  </p>
                  <p className="text-xs text-[#E9EAF6] mt-0.5">
                    Playgroup to Class VIII • Laheriasarai, Darbhanga
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
