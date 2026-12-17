import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleScrollUp}
      aria-label="Scroll back to top"
      className="fixed bottom-22 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#252B59] text-white border border-[#D6AD60]/60 shadow-lg transition-all duration-200 hover:bg-[#394477] hover:-translate-y-0.5 cursor-pointer"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
