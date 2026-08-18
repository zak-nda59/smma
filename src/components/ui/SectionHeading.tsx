import { type ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 md:mb-16 lg:mb-20 ${
        align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-2xl"
      } ${className}`}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg md:text-xl text-muted leading-relaxed text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

export function SectionWrapper({
  id,
  children,
  className = "",
  dark = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`section-padding section-spacing ${
        dark ? "bg-foreground text-white" : ""
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
