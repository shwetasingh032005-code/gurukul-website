export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className = "",
}) {
  const isCentered = align === "center";

  return (
    <div
      className={`${isCentered ? "mx-auto text-center max-w-3xl" : "max-w-2xl text-left"} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-widest ${
            light
              ? "bg-white/10 text-[#D6AD60] border border-white/15"
              : "bg-[#F5EBD4] text-[#252B59] border border-[#D6AD60]/40"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60]" />
          {eyebrow}
        </div>
      )}

      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight ${
          light ? "text-white" : "text-[#252B59]"
        }`}
      >
        {title}
      </h2>

      <div
        className={`mt-4 h-1 w-16 rounded-full bg-[#D6AD60] ${
          isCentered ? "mx-auto" : ""
        }`}
      />

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? "text-[#E9EAF6]" : "text-[#25283D]/85"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
