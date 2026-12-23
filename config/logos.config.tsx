import type { SVGProps } from "react";
import { siteConfig } from "@/config/site.config";

/**
 * All inline SVG brand marks live strictly here and inherit `currentColor`
 * so light/dark theme switching works automatically with zero edits to UI components.
 */
export function BobLabsMark({
  className = "h-7 w-7",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="9"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeOpacity="0.28"
      />
      <path
        d="M11 10.5H19.5C22.2614 10.5 24.5 12.2909 24.5 14.5C24.5 16.0513 23.3955 17.3961 21.7812 18.0625C23.8281 18.6719 25.25 20.2344 25.25 22.05C25.25 24.5077 22.7876 26.5 19.75 26.5H11V10.5Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="10.5" r="2.75" className="fill-accent" />
      <path
        d="M11 18.25H20.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BobLabsWordmark({
  showTagline = false,
  className = "",
}: {
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BobLabsMark className="h-7 w-7 text-foreground shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-semibold tracking-tight text-foreground">
          {siteConfig.brand.name}
        </span>
        {showTagline ? (
          <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
            {siteConfig.owner.displayName}
          </span>
        ) : null}
      </span>
    </span>
  );
}
