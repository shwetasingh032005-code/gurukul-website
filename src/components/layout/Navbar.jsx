import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "../common/Container";
import SchoolLogo from "../common/SchoolLogo";
import Button from "../common/Button";
import { navLinks } from "../../data/navigation";
import { schoolInfo } from "../../data/schoolInfo";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 border-b border-[#E0E2F0] ${
        scrolled ? "shadow-md" : "shadow-xs"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Left: Brand Logo & School Name */}
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 group"
            aria-label={`${schoolInfo.name} - Home`}
          >
            <SchoolLogo className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <div className="min-w-0">
              <span className="block font-heading text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#252B59] leading-tight truncate">
                {schoolInfo.name}
              </span>
              <span className="hidden xs:block sm:block text-[11px] sm:text-xs font-medium text-[#394477] truncate">
                {schoolInfo.tagline}
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 rounded-lg text-sm font-semibold font-heading transition-colors duration-200 ${
                    isActive
                      ? "text-[#252B59] bg-[#E9EAF6]"
                      : "text-[#25283D] hover:text-[#252B59] hover:bg-[#F5F5FA]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-[#D6AD60]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Apply Now CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <div className="hidden lg:block">
              <Button to="/admissions" variant="primary" size="sm">
                <span>Apply Now</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E0E2F0] bg-[#F5F5FA] text-[#252B59] hover:bg-[#E9EAF6] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-[#E0E2F0] bg-white shadow-lg"
          >
            <Container className="py-4">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold font-heading transition-colors ${
                        isActive
                          ? "bg-[#E9EAF6] text-[#252B59] border-l-4 border-[#D6AD60]"
                          : "text-[#25283D] hover:bg-[#F5F5FA] hover:text-[#252B59]"
                      }`
                    }
                  >
                    <span>{link.name}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 pt-4 border-t border-[#E0E2F0] flex flex-col sm:flex-row gap-3">
                <Button to="/admissions" variant="primary" className="w-full">
                  <span>Apply Now ({schoolInfo.admissionSession})</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href={`tel:${schoolInfo.contact.phone}`}
                  variant="outline"
                  className="w-full"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {schoolInfo.contact.phone}</span>
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
