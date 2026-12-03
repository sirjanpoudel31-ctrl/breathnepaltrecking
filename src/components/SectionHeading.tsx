interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses}`}>
      <span
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] ${
          isDark ? "text-gold-light" : "text-gold-dark"
        }`}
      >
        <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
        {eyebrow}
        {align === "center" && (
          <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
        )}
      </span>
      <h2
        className={`mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl ${
          isDark ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-ivory/80" : "text-charcoal/75"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
