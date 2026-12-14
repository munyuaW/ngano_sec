import type { ContactDetails, PaymentDetail } from "@/types";

export const site = {
  name: "Ngano Secondary and Senior School",
  shortName: "Ngano Secondary",
  motto: "In Pursuit of Excellence",
  logo: { src: "/images/logo/logo.jpg", alt: "Ngano Secondary School crest" },
  author: { name: "munyuaw.io", url: "https://portfolio-munyua.vercel.app" },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8111709532527!2d36.2695047749647!3d-0.10846649989046285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1829dd67ec43c34b%3A0xa7026a47d9fb859e!2sNgano%20Secondary%20School!5e0!3m2!1sen!2ske!4v1754745807917!5m2!1sen!2ske",
  feedback: {
    endpoint: "https://api.web3forms.com/submit",
    // Web3Forms access keys are public by design; they only route submissions to the school inbox.
    accessKey: "ea362051-7f23-4cd2-86b1-b3a65ef28a81",
  },
} as const;

export const contact: ContactDetails = {
  phone: { display: "+254 115 080 359", href: "tel:+254115080359" },
  email: "nganosecondaryschool@gmail.com",
  postalAddress: "P.O. Box 622-20300, Nyahururu",
  location: "Ngano, Nyandarua County",
  officeHours: "Monday–Friday, 8:00 AM – 5:00 PM",
};

export const paymentDetails: PaymentDetail[] = [
  { label: "Bank", value: "KCB" },
  { label: "Account Name", value: "Ngano Secondary School" },
  { label: "Account Number", value: "1102113166" },
  { label: "Mpesa Paybill", value: "522123" },
  { label: "Mpesa Account", value: "27638KNameAdminNo" },
];
