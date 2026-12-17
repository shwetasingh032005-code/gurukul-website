import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { galleryItems } from "../../data/gallery";

const categories = ["All", ...new Set(galleryItems.map((item) => item.category))];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Campus Moments"
            title="School Gallery"
            description="A glimpse into joyful classroom sessions, creative expression, smart learning, and active outdoor play at Gurukul Children Public School."
          />
        </MotionReveal>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold font-heading transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#252B59] text-white shadow-xs"
                    : "bg-white text-[#25283D] border border-[#E0E2F0] hover:border-[#252B59] hover:text-[#252B59]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Consistent-Ratio Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.04}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Preview ${item.title}`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-white border border-[#E0E2F0] shadow-xs text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#D6AD60]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E9EAF6]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#252B59]/0 group-hover:bg-[#252B59]/65 transition-colors duration-300 flex flex-col justify-between p-4">
                  <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D6AD60] text-[#252B59] shadow-md">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-block rounded-full bg-[#D6AD60] px-2.5 py-0.5 text-[11px] font-bold font-heading text-[#252B59]">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </button>
            </MotionReveal>
          ))}
        </div>
      </Container>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B59]/92 backdrop-blur-xs p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl border-2 border-[#D6AD60]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#252B59] text-white hover:bg-[#394477] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image Display */}
              <div className="relative bg-[#252B59] aspect-[16/10] sm:aspect-[16/9]">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  className="h-full w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#252B59] hover:bg-[#D6AD60] transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#252B59] hover:bg-[#D6AD60] transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-white px-6 py-4">
                <div>
                  <span className="inline-block rounded-full bg-[#F5EBD4] px-2.5 py-0.5 text-xs font-semibold text-[#252B59]">
                    {activePhoto.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#252B59]">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-[#25283D]/85">{activePhoto.caption}</p>
                </div>
                <span className="text-xs font-semibold text-[#394477] shrink-0">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
