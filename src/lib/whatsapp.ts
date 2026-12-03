import { siteConfig } from "@/data/siteConfig";

export function buildWhatsAppUrl(
  trekTitle?: string,
  customMessage?: string
): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const message =
    customMessage ??
    (trekTitle
      ? `Hello Breath Nepal Trekking, I am interested in booking the ${trekTitle}. Please provide me with more information.`
      : "Hello Breath Nepal Trekking, I would like to inquire about planning a trekking journey in Nepal. Please share more details.");

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
