import { SITE } from "@/lib/constants";

export function Logo({
  className = "",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div
        className={`relative w-9 h-9 rounded-lg flex items-center justify-center ${
          inverted ? "bg-white" : "bg-accent"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`w-5 h-5 ${inverted ? "text-accent" : "text-white"}`}
          aria-hidden="true"
        >
          <path
            d="M12 19V5M12 5L6.5 10.5M12 5L17.5 10.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span
        className={`font-semibold text-lg tracking-tight ${
          inverted ? "text-white" : "text-foreground"
        }`}
      >
        {SITE.name}
      </span>
    </div>
  );
}
