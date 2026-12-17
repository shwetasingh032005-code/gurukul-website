import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  Send,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import MotionReveal from "../common/MotionReveal";
import { schoolInfo } from "../../data/schoolInfo";
import {
  buildAdmissionEnquiryMessage,
  buildWhatsAppUrl,
} from "../../utils/whatsapp";

export default function AdmissionForm() {
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      parentName: "",
      studentName: "",
      phone: "",
      email: "",
      dob: "",
      classApplying: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    const formattedMessage = buildAdmissionEnquiryMessage(data);
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);
    setLastWhatsAppUrl(whatsappUrl);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    toast.success(
      "WhatsApp has been opened with your pre-filled admission enquiry. Please press Send in WhatsApp to reach the school.",
      { duration: 6000 }
    );

    reset();
  };

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-[#25283D] placeholder:text-[#25283D]/45 transition-colors focus:outline-none focus:border-[#252B59] focus:ring-2 focus:ring-[#D6AD60]/40";

  return (
    <section id="enquiry-form" className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#E0E2F0]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Admission Information */}
          <MotionReveal className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Registration Enquiry"
              title="Submit an Admission Enquiry"
              description="Complete the enquiry form to send your child's admission details directly to our school WhatsApp desk for quick guidance."
              align="left"
            />

            <div className="rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#252B59]">
                Direct Admissions Contact
              </h3>

              <div className="space-y-3.5 text-sm">
                <a
                  href={`tel:${schoolInfo.contact.phone}`}
                  className="flex items-start gap-3 text-[#25283D] hover:text-[#252B59] transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9EAF6] text-[#252B59]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-xs font-semibold text-[#394477]">
                      Primary Phone
                    </span>
                    <span className="font-semibold">{schoolInfo.contact.phone}</span>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    `Hello ${schoolInfo.name}, I would like to enquire about Admissions for Session ${schoolInfo.admissionSession}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#25283D] hover:text-[#252B59] transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5EBD4] text-[#252B59]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-xs font-semibold text-[#394477]">
                      WhatsApp Enquiry Desk
                    </span>
                    <span className="font-semibold">{schoolInfo.contact.whatsapp}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${schoolInfo.contact.email}`}
                  className="flex items-start gap-3 text-[#25283D] hover:text-[#252B59] transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9EAF6] text-[#252B59]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-xs font-semibold text-[#394477]">
                      Official Email
                    </span>
                    <span className="font-semibold break-all">
                      {schoolInfo.contact.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-[#25283D] pt-1">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9EAF6] text-[#252B59]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-xs font-semibold text-[#394477]">
                      Campus Address
                    </span>
                    <p className="font-medium leading-relaxed">
                      {schoolInfo.location.officialAddress}
                    </p>
                    <p className="text-xs text-[#25283D]/75 mt-1">
                      Landmark: {schoolInfo.location.landmarkReference}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#E9EAF6]/70 border border-[#E0E2F0] p-4 text-xs sm:text-sm text-[#25283D]">
              <p>
                <strong>How WhatsApp Enquiry Works:</strong> This is a static school
                website and does not store personal form data on a server. Submitting
                this form formats your details into a ready-to-send WhatsApp message to{" "}
                <strong>{schoolInfo.contact.whatsapp}</strong>.
              </p>
            </div>
          </MotionReveal>

          {/* Right Column: Validated Admission Form */}
          <MotionReveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F5F5FA] border border-[#E0E2F0] p-6 sm:p-8 lg:p-9 shadow-sm">
              <div className="mb-6 pb-4 border-b border-[#E0E2F0]">
                <h3 className="text-xl sm:text-2xl font-bold text-[#252B59]">
                  Admission Enquiry Form ({schoolInfo.admissionSession})
                </h3>
                <p className="mt-1 text-sm text-[#25283D]/80">
                  Fields marked with <span className="text-red-700 font-bold">*</span> are
                  required.
                </p>
              </div>

              {lastWhatsAppUrl && (
                <div className="mb-6 rounded-xl bg-[#E9EAF6] border border-[#394477]/40 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-sm text-[#252B59]">
                    <CheckCircle2 className="h-5 w-5 text-[#394477] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Your WhatsApp enquiry message is ready!
                      </p>
                      <p className="text-xs text-[#25283D]/85 mt-0.5">
                        If WhatsApp did not open automatically, click the button to send
                        your pre-filled enquiry directly.
                      </p>
                    </div>
                  </div>
                  <Button
                    href={lastWhatsAppUrl}
                    target="_blank"
                    variant="primary"
                    size="sm"
                    className="shrink-0"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Parent/Guardian Name */}
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-sm font-semibold text-[#252B59] mb-1.5"
                    >
                      Parent / Guardian Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      placeholder="Enter parent or guardian full name"
                      className={`${inputBase} ${
                        errors.parentName ? "border-red-600" : "border-[#E0E2F0]"
                      }`}
                      {...register("parentName", {
                        required: "Parent or guardian name is required.",
                        minLength: {
                          value: 2,
                          message: "Please enter at least 2 characters.",
                        },
                      })}
                    />
                    {errors.parentName && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.parentName.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Student Name */}
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-sm font-semibold text-[#252B59] mb-1.5"
                    >
                      Student Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      placeholder="Enter student full name"
                      className={`${inputBase} ${
                        errors.studentName ? "border-red-600" : "border-[#E0E2F0]"
                      }`}
                      {...register("studentName", {
                        required: "Student name is required.",
                        minLength: {
                          value: 2,
                          message: "Please enter at least 2 characters.",
                        },
                      })}
                    />
                    {errors.studentName && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.studentName.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#252B59] mb-1.5"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g., 9876543210"
                      className={`${inputBase} ${
                        errors.phone ? "border-red-600" : "border-[#E0E2F0]"
                      }`}
                      {...register("phone", {
                        required: "Phone number is required.",
                        pattern: {
                          value: /^(\+91[\-\s]?)?[0]?[6-9]\d{9}$/,
                          message: "Please enter a valid 10-digit Indian mobile number.",
                        },
                      })}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#252B59] mb-1.5"
                    >
                      Email Address <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className={`${inputBase} ${
                        errors.email ? "border-red-600" : "border-[#E0E2F0]"
                      }`}
                      {...register("email", {
                        required: "Email address is required.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Please enter a valid email address.",
                        },
                      })}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Date of Birth */}
                  <div>
                    <label
                      htmlFor="dob"
                      className="block text-sm font-semibold text-[#252B59] mb-1.5"
                    >
                      Student Date of Birth <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="dob"
                      type="date"
                      max={new Date().toISOString().split("T")[0]}
                      className={`${inputBase} ${
                        errors.dob ? "border-red-600" : "border-[#E0E2F0]"
                      }`}
                      {...register("dob", {
                        required: "Student date of birth is required.",
                      })}
                    />
                    {errors.dob && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.dob.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Class Applying For */}
                  <div>
                    <label
                      htmlFor="classApplying"
                      className="block text-sm font-semibold text-[#252B59] mb-1.5"
                    >
                      Class Applying For <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="classApplying"
                      className={`${inputBase} ${
                        errors.classApplying ? "border-red-600" : "border-[#E0E2F0]"
                      }`}
                      {...register("classApplying", {
                        required: "Please select the class applying for.",
                      })}
                    >
                      <option value="">-- Select Class --</option>
                      {schoolInfo.classesList.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                    {errors.classApplying && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.classApplying.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#252B59] mb-1.5"
                  >
                    Message / Questions (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Share any questions regarding school transport, campus visit timings, or admission guidance..."
                    className={`${inputBase} border-[#E0E2F0] resize-y`}
                    {...register("message")}
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    <span>Send Enquiry via WhatsApp</span>
                  </Button>
                </div>
              </form>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
