import { motion, useReducedMotion } from "framer-motion";
import Container from "./Container";
import Breadcrumb from "./Breadcrumb";

export default function PageHero({
  badge,
  title,
  description,
  breadcrumbItems = [],
  highlights = [],
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#252B59] py-14 sm:py-18 lg:py-20 text-white">
      {/* Subtle architectural line accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 20%, #D6AD60 0%, transparent 45%), radial-gradient(circle at 10% 90%, #394477 0%, transparent 40%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-1 bg-[#D6AD60]"
      />

      <Container className="relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <Breadcrumb items={breadcrumbItems} light />

          {badge && (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#D6AD60]/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#D6AD60]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60]" />
              {badge}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            {title}
          </h1>

          {description && (
            <p className="mt-4 text-base sm:text-lg text-[#E9EAF6] leading-relaxed max-w-2xl">
              {description}
            </p>
          )}

          {highlights.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2.5">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#F5F5FA]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60]" />
                  {item}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
