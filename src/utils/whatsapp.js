import { schoolInfo } from "../data/schoolInfo";

const WHATSAPP_NUMBER = schoolInfo.contact.whatsappRaw; // 918936898203

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl() {
  const message =
    "Hello Gurukul Children Public School, I would like to enquire about Admissions for Session 2026–27.";
  return buildWhatsAppUrl(message);
}

export function buildAdmissionEnquiryMessage(formData) {
  const lines = [
    `*Admission Enquiry — ${schoolInfo.name}*`,
    `Session: ${schoolInfo.admissionSession}`,
    "",
    `• *Parent/Guardian Name:* ${formData.parentName}`,
    `• *Student Name:* ${formData.studentName}`,
    `• *Phone Number:* ${formData.phone}`,
    `• *Email:* ${formData.email}`,
    `• *Date of Birth:* ${formData.dob}`,
    `• *Class Applying For:* ${formData.classApplying}`,
  ];

  if (formData.message && formData.message.trim()) {
    lines.push(`• *Message:* ${formData.message.trim()}`);
  }

  lines.push("");
  lines.push("Sent via the official website enquiry form.");
  return lines.join("\n");
}

export function buildContactEnquiryMessage(formData) {
  const lines = [
    `*Website Contact Enquiry — ${schoolInfo.name}*`,
    "",
    `• *Name:* ${formData.name}`,
    `• *Phone:* ${formData.phone}`,
    `• *Email:* ${formData.email}`,
    `• *Subject:* ${formData.subject}`,
    `• *Message:* ${formData.message.trim()}`,
    "",
    "Sent via the Gurukul Children Public School website.",
  ];

  return lines.join("\n");
}
