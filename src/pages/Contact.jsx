import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/common/PageHero";
import Container from "../components/common/Container";
import MotionReveal from "../components/common/MotionReveal";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";
import LocationMap from "../components/contact/LocationMap";
import { schoolInfo } from "../data/schoolInfo";

export default function Contact() {
  usePageMeta(
    "Contact Us | Gurukul Children Public School, Laheriasarai, Darbhanga",
    "Get in touch with Gurukul Children Public School at Patla School Campus (Old), Kherajpur Road, Laheriasarai, Darbhanga. Call 8709993684 or WhatsApp +91 89368 98203."
  );

  return (
    <>
      <PageHero
        badge="We Are Here To Help"
        title="Get in Touch With Us"
        description="We would love to help you learn more about Gurukul Children Public School."
        breadcrumbItems={[{ label: "Contact Us" }]}
        highlights={[
          `Phone: ${schoolInfo.contact.phone}`,
          `WhatsApp: ${schoolInfo.contact.whatsapp}`,
          "Laheriasarai, Darbhanga",
        ]}
      />

      <ContactInfo />

      <section className="bg-[#F5F5FA] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <MotionReveal className="lg:col-span-7">
              <ContactForm />
            </MotionReveal>
            <MotionReveal delay={0.1} className="lg:col-span-5">
              <LocationMap />
            </MotionReveal>
          </div>
        </Container>
      </section>
    </>
  );
}
