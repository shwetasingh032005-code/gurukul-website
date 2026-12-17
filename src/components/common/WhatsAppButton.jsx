import { MessageCircle } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "../../utils/whatsapp";
import { schoolInfo } from "../../data/schoolInfo";

export default function WhatsAppButton() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${schoolInfo.name} on WhatsApp`}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#252B59] text-white border-2 border-[#D6AD60] px-4 py-3 shadow-xl transition-all duration-200 hover:bg-[#394477] hover:-translate-y-0.5"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D6AD60] text-[#252B59]">
        <MessageCircle className="h-4 w-4 fill-current" />
      </span>
      <span className="hidden sm:inline text-sm font-semibold font-heading tracking-wide pr-1">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
