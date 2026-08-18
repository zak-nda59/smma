import { SITE } from "@/lib/constants";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5 text-white"
          aria-hidden="true"
        >
          <path
            d="M4 20V8L12 4L20 8V20H4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 20V14H15V20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect
            x="10"
            y="10"
            width="4"
            height="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <span className="font-semibold text-lg tracking-tight text-foreground">
        {SITE.name}
      </span>
    </div>
  );
}
