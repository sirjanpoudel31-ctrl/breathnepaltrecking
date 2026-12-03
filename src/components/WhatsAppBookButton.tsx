import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppBookButtonProps {
  trekTitle?: string;
  label?: string;
  variant?: "primary" | "gold" | "outline-dark" | "outline-light";
  className?: string;
}

export function WhatsAppBookButton({
  trekTitle,
  label = "Book via WhatsApp",
  variant = "gold",
  className = "",
}: WhatsAppBookButtonProps) {
  const variantClass = {
    primary: "btn-primary",
    gold: "btn-gold",
    "outline-dark": "btn-outline-dark",
    "outline-light": "btn-outline-light",
  }[variant];

  return (
    <a
      href={buildWhatsAppUrl(trekTitle)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClass} ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
