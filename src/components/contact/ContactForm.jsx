import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  Send,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import Button from "../common/Button";
import { schoolInfo } from "../../data/schoolInfo";
import {
  buildContactEnquiryMessage,
  buildWhatsAppUrl,
} from "../../utils/whatsapp";

export default function ContactForm() {
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    const formatted = buildContactEnquiryMessage(data);
    const whatsappUrl = buildWhatsAppUrl(formatted);
    setLastWhatsAppUrl(whatsappUrl);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    toast.success(
      "WhatsApp has been opened with your pre-filled message to Gurukul Children Public School.",
      { duration: 6000 }
    );

    reset();
  };

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-[#25283D] placeholder:text-[#25283D]/45 transition-colors focus:outline-none focus:border-[#252B59] focus:ring-2 focus:ring-[#D6AD60]/40";

  return (
    <div className="rounded-2xl bg-white border border-[#E0E2F0] p-6 sm:p-8 shadow-sm">
      <div className="mb-6 pb-4 border-b border-[#E0E2F0]">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#394477]">
          Send a Direct Enquiry
        </span>
        <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#252B59]">
          Write to Us via WhatsApp
        </h2>
        <p className="mt-2 text-sm text-[#25283D]/80">
          Have a question about academics, transport, or campus visits? Fill in the form
          below to send a neatly formatted enquiry to our school WhatsApp desk (
          {schoolInfo.contact.whatsapp}).
        </p>
      </div>

      {lastWhatsAppUrl && (
        <div className="mb-6 rounded-xl bg-[#E9EAF6] border border-[#394477]/40 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-2.5 text-sm text-[#252B59]">
            <CheckCircle2 className="h-5 w-5 text-[#394477] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">WhatsApp enquiry prepared!</p>
              <p className="text-xs text-[#25283D]/85 mt-0.5">
                Click below if WhatsApp didn&apos;t launch automatically in a new tab.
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
          {/* Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#252B59] mb-1.5"
            >
              Your Name <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Enter your full name"
              className={`${inputBase} ${
                errors.name ? "border-red-600" : "border-[#E0E2F0]"
              }`}
              {...register("name", {
                required: "Your name is required.",
                minLength: {
                  value: 2,
                  message: "Please enter at least 2 characters.",
                },
              })}
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name.message}</span>
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-[#252B59] mb-1.5"
            >
              Phone Number <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="e.g., 9876543210"
              className={`${inputBase} ${
                errors.phone ? "border-red-600" : "border-[#E0E2F0]"
              }`}
              {...register("phone", {
                required: "Phone number is required.",
                pattern: {
                  value: /^(\+91[\-\s]?)?[0]?[6-9]\d{9}$/,
                  message: "Please enter a valid 10-digit mobile number.",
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#252B59] mb-1.5"
            >
              Email Address <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-email"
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

          {/* Subject */}
          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-semibold text-[#252B59] mb-1.5"
            >
              Subject <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="e.g., Admission Enquiry / Campus Visit"
              className={`${inputBase} ${
                errors.subject ? "border-red-600" : "border-[#E0E2F0]"
              }`}
              {...register("subject", {
                required: "Please enter a subject.",
                minLength: {
                  value: 3,
                  message: "Subject should be at least 3 characters.",
                },
              })}
            />
            {errors.subject && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.subject.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#252B59] mb-1.5"
          >
            Message <span className="text-red-700">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Write your question or enquiry here..."
            className={`${inputBase} resize-y ${
              errors.message ? "border-red-600" : "border-[#E0E2F0]"
            }`}
            {...register("message", {
              required: "Please enter your message.",
              minLength: {
                value: 10,
                message: "Please provide at least 10 characters.",
              },
            })}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message.message}</span>
            </p>
          )}
        </div>

        <p className="text-xs text-[#25283D]/75">
          Note: Submitting this static form opens WhatsApp with your pre-filled message;
          no details are stored in an external database.
        </p>

        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          <span>Send Message on WhatsApp</span>
        </Button>
      </form>
    </div>
  );
}
