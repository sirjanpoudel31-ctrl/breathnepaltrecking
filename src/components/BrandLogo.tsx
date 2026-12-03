import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  asLink = true,
}: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-charcoal";
  const subColor = variant === "light" ? "text-gold-light" : "text-forest";

  const sizeStyles = {
    sm: {
      title: "text-lg sm:text-xl",
      sub: "text-[9px] tracking-[0.28em]",
      icon: "h-7 w-7",
    },
    md: {
      title: "text-xl sm:text-2xl",
      sub: "text-[10px] tracking-[0.3em]",
      icon: "h-8 w-8",
    },
    lg: {
      title: "text-2xl sm:text-3xl",
      sub: "text-[11px] tracking-[0.34em]",
      icon: "h-10 w-10",
    },
  }[size];

  const inner = (
    <span className="inline-flex items-center gap-3 select-none group">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeStyles.icon} shrink-0 text-gold transition-transform duration-500 group-hover:scale-105`}
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="18.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <path
          d="M7 26.5L15.2 14.5L20.5 21.8L25.5 13.2L33 26.5H7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 26.5L17.5 19.5L21 24.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.7"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="9.5" r="1.3" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.14em] uppercase ${sizeStyles.title} ${textColor}`}
        >
          Breath Nepal
        </span>
        <span
          className={`mt-1 font-sans font-semibold uppercase ${sizeStyles.sub} ${subColor}`}
        >
          Trekking &bull; Pokhara
        </span>
      </span>
    </span>
  );

  if (!asLink) return inner;

  return (
    <Link
      href="/"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
      aria-label="Breath Nepal Trekking — Home"
    >
      {inner}
    </Link>
  );
}
