import { cn } from "@/lib/utils";

interface PerpendicularMarkProps {
  className?: string;
  size?: number;
}

/**
 * The brand's signature element: two crossing perpendicular lines,
 * derived directly from the Perpendicular logo. Used as the navbar mark,
 * a structural section divider, and a motion element throughout the site.
 */
export function PerpendicularMark({ className, size = 32 }: PerpendicularMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="18" y2="42" stroke="var(--color-violet)" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="30" y1="6" x2="30" y2="42" stroke="var(--color-coral)" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="6" y1="17" x2="42" y2="17" stroke="var(--color-coral)" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="6" y1="29" x2="42" y2="29" stroke="var(--color-violet)" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}
