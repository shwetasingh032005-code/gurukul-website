import { Phone, MessageCircle, Mail, MapPin, PhoneCall } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";
import { buildGeneralWhatsAppUrl } from "../../utils/whatsapp";

export default function ContactInfo() {
  const contactCards = [
    {
      title: "School Phone",
      value: schoolInfo.contact.phone,
      subtitle: "Call for general & admission queries",
      href: `tel:${schoolInfo.contact.phone}`,
      icon: Phone,
      actionLabel: "Call Now",
      external: false,
    },
    {
      title: "WhatsApp Desk",
      value: schoolInfo.contact.whatsapp,
      subtitle: "Quick admission & campus enquiries",
      href: buildGeneralWhatsAppUrl(),
      icon: MessageCircle,
      actionLabel: "Message on WhatsApp",
      external: true,
    },

    {
      title: "Official Email",
      value: schoolInfo.contact.email,
      subtitle: "Write to us anytime with your queries",
      href: `mailto:${schoolInfo.contact.email}`,
      icon: Mail,
      actionLabel: "Send Email",
      external: false,
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E0E2F0]">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Reach Our School"
            title="Contact Information"
            description="Connect with Gurukul Children Public School directly by phone, WhatsApp, email, or visit our campus in Laheriasarai, Darbhanga."
          />
        </MotionReveal>

        <div className="mt-12 grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <MotionReveal key={card.title} delay={idx * 0.06}>
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col justify-between rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md hover:border-[#D6AD60]"
                >
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#252B59] text-[#D6AD60] transition-transform group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#394477]">
                      {card.title}
                    </span>
                    <p className="mt-1.5 font-heading text-base font-bold text-[#252B59] break-all">
                      {card.value}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#25283D]/80">
                      {card.subtitle}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center text-xs font-bold font-heading text-[#252B59] group-hover:text-[#394477] underline underline-offset-4">
                    {card.actionLabel}
                  </span>
                </a>
              </MotionReveal>
            );
          })}
        </div>

        {/* Full-Width Campus Address Highlight Card */}
        <MotionReveal delay={0.15}>
          <div className="mt-6 rounded-2xl bg-[#252B59] text-white p-6 sm:p-8 border-l-4 border-[#D6AD60] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D6AD60] text-[#252B59]">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AD60]">
                  School Campus Address
                </span>
                <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
                  {schoolInfo.location.officialAddress}
                </h3>
                <p className="mt-1.5 text-sm text-[#E9EAF6]">
                  <strong>Nearby Landmark Reference:</strong>{" "}
                  {schoolInfo.location.landmarkReference}
                </p>
              </div>
            </div>

            <a
              href={schoolInfo.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D6AD60] px-5 py-3 text-sm font-semibold font-heading text-[#252B59] hover:bg-[#c89d4e] transition-colors"
            >
              <MapPin className="h-4 w-4" />
              <span>Open Campus on Maps</span>
            </a>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
