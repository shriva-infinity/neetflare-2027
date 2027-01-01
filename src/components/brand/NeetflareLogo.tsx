import { cn } from "@/lib/utils";

interface NeetflareLogoProps {
  compact?: boolean;
  darkText?: boolean;
  className?: string;
}

export function NeetflareLogo({
  compact = false,
  darkText = true,
  className,
}: NeetflareLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#171717] shadow-sm ring-1 ring-black/10">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="neetflareMarkGrad"
              x1="7"
              y1="5"
              x2="30"
              y2="32"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <path
            d="M19.4 5.5C20 10.6 16.5 13.3 14.5 15.9C12.8 18.1 12.2 20.6 13 23.1C13.6 25.1 15.4 26.8 18 26.8C21.1 26.8 23.6 24.3 23.6 21.1C23.6 18.7 22.3 16.8 21.1 15.4C23.1 15.9 25.3 17.7 26.1 20.4C27.3 24 25.5 28.4 21.9 30.2C18.1 32.1 13.4 30.9 10.9 27.4C8.4 23.9 8.8 19 11.2 15.4C13.5 11.9 17.2 9.6 19.4 5.5Z"
            fill="url(#neetflareMarkGrad)"
          />
          <path
            d="M18.2 16.8C19.4 18.5 20.2 19.9 20.2 21.5C20.2 23.2 19.1 24.4 17.7 24.4C16.3 24.4 15.3 23.3 15.3 21.8C15.3 20.1 16.5 18.6 18.2 16.8Z"
            fill="#FFF7ED"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "font-display text-lg font-extrabold tracking-tight",
              darkText ? "text-[#171717]" : "text-white"
            )}
          >
            NEETFLARE
          </span>
          <span className="rounded-md bg-[#FFF7ED] px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-[#F97316] ring-1 ring-[#F97316]/25">
            2027
          </span>
        </div>
      )}
    </div>
  );
}
