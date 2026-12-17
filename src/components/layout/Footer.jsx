import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import Container from "../common/Container";
import SchoolLogo from "../common/SchoolLogo";
import { FacebookIcon, InstagramIcon } from "../common/SocialIcons";
import { navLinks } from "../../data/navigation";
import { schoolInfo } from "../../data/schoolInfo";
import { buildGeneralWhatsAppUrl } from "../../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-[#252B59] text-[#F5F5FA] border-t-4 border-[#D6AD60]">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: School Logo & Introduction */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <SchoolLogo
                variant="light"
                className="h-14 w-14 shrink-0 transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <span className="block font-heading text-base font-bold text-white leading-tight">
                  {schoolInfo.name}
                </span>
                <span className="block text-xs text-[#D6AD60] font-medium mt-0.5">
                  Est. {schoolInfo.established} • {schoolInfo.schoolType}
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#E9EAF6]/90 leading-relaxed">
              Nurturing curious young minds from {schoolInfo.classesOffered} through
              quality {schoolInfo.schoolType} education guided by the{" "}
              {schoolInfo.curriculum} in Laheriasarai, Darbhanga.
            </p>

            <p className="text-xs italic text-[#D6AD60] border-l-2 border-[#D6AD60] pl-3">
              &ldquo;{schoolInfo.tagline}&rdquo;
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60]" />
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-2 text-[#E9EAF6] hover:text-[#D6AD60] transition-colors"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-[#D6AD60]" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-lg bg-white/8 border border-white/15 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD60]">
                Admissions Open {schoolInfo.admissionSession}
              </p>
              <p className="text-xs text-[#E9EAF6] mt-1">
                Classes: {schoolInfo.classesOffered}
              </p>
              <Link
                to="/admissions"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#D6AD60] underline underline-offset-4"
              >
                Submit Admission Enquiry
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h3 className="font-heading text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60]" />
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-[#E9EAF6]">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#D6AD60] shrink-0 mt-1" />
                <div>
                  <a
                    href={`tel:${schoolInfo.contact.phone}`}
                    className="hover:text-[#D6AD60] transition-colors block"
                  >
                    {schoolInfo.contact.phone}
                  </a>
                  <a
                    href={`tel:${schoolInfo.contact.additionalPhone}`}
                    className="hover:text-[#D6AD60] transition-colors text-xs text-[#E9EAF6]/80 block"
                  >
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#D6AD60] shrink-0 mt-1" />
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D6AD60] transition-colors"
                >
                  WhatsApp: {schoolInfo.contact.whatsapp}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#D6AD60] shrink-0 mt-1" />
                <a
                  href={`mailto:${schoolInfo.contact.email}`}
                  className="hover:text-[#D6AD60] transition-colors break-all"
                >
                  {schoolInfo.contact.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D6AD60] shrink-0 mt-1" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <p>{schoolInfo.location.officialAddress}</p>
                  <p className="mt-1 text-xs text-[#E9EAF6]/75">
                    Landmark: {schoolInfo.location.landmarkReference}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media & Campus Directions */}
          <div>
            <h3 className="font-heading text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60]" />
              Connect With Us
            </h3>
            <p className="text-sm text-[#E9EAF6]/90 mb-4 leading-relaxed">
              Follow school announcements, classroom activities, and admission updates on
              our official pages.
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={schoolInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg bg-white/10 border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:bg-[#394477] hover:border-[#D6AD60]/60 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FacebookIcon className="h-4 w-4 text-[#D6AD60]" />
                  <span>Facebook Page</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#D6AD60]" />
              </a>

              <a
                href={schoolInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg bg-white/10 border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:bg-[#394477] hover:border-[#D6AD60]/60 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 text-[#D6AD60]" />
                  <span>Instagram</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#D6AD60]" />
              </a>

              <a
                href={schoolInfo.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg bg-[#D6AD60] px-4 py-2.5 text-sm font-semibold font-heading text-[#252B59] hover:bg-[#c89d4e] transition-colors mt-1"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>View on Google Maps</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/15 bg-[#1B2044]">
        <Container className="py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#E9EAF6]/85 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} {schoolInfo.name}. All rights reserved.
            </p>
            <p>
              {schoolInfo.schoolType} • {schoolInfo.curriculum} •{" "}
              {schoolInfo.classesOffered} • Laheriasarai, Darbhanga
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
