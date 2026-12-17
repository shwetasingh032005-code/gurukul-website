import { Phone, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import { schoolInfo } from "../../data/schoolInfo";
import { buildGeneralWhatsAppUrl } from "../../utils/whatsapp";

export default function TopBar() {
  return (
    <div className="bg-[#252B59] text-white text-xs sm:text-sm border-b border-[#D6AD60]/30">
      <Container className="py-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="font-medium text-[#E9EAF6]">
              Welcome to {schoolInfo.name}
            </span>
            <span className="hidden md:inline text-[#D6AD60]/70" aria-hidden="true">
              |
            </span>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D6AD60]/20 border border-[#D6AD60]/50 px-2.5 py-0.5 text-xs font-semibold text-[#F5EBD4] hover:bg-[#D6AD60] hover:text-[#252B59] transition-colors"
            >
              <Sparkles className="h-3 w-3 text-[#D6AD60]" />
              <span>Admissions Open {schoolInfo.admissionSession}</span>
            </Link>
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-4 text-xs sm:text-sm">
            <a
              href={`tel:${schoolInfo.contact.phone}`}
              className="inline-flex items-center gap-1.5 text-[#F5F5FA] hover:text-[#D6AD60] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#D6AD60]" />
              <span>{schoolInfo.contact.phone}</span>
            </a>
            <span className="text-white/30" aria-hidden="true">
              •
            </span>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#F5F5FA] hover:text-[#D6AD60] transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#D6AD60]" />
              <span>{schoolInfo.contact.whatsapp}</span>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
