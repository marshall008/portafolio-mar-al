import { LOGO, LOGO_COLORS } from "@/lib/logo";

type Variant = "color" | "mono" | "accent";

/**
 * The MG monogram. Variants let it sit on any surface:
 * - color:  the original coral + cream (for dark backgrounds)
 * - mono:   a single flat colour (currentColor), for one-ink uses
 * - accent: coral + near-white, a quieter two-tone for small sizes
 */
export default function LogoMark({
  variant = "color",
  className,
  title,
}: {
  variant?: Variant;
  className?: string;
  title?: string;
}) {
  const fills =
    variant === "mono"
      ? { a: "currentColor", b: "currentColor", bOpacity: 0.55 }
      : variant === "accent"
        ? { a: LOGO_COLORS.coral, b: "#f6f1ea", bOpacity: 1 }
        : { a: LOGO_COLORS.coral, b: LOGO_COLORS.cream, bOpacity: 1 };

  return (
    <svg
      viewBox={LOGO.viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill={fills.a} fillRule="evenodd" d={LOGO.pink} />
      <path fill={fills.b} fillOpacity={fills.bOpacity} fillRule="evenodd" d={LOGO.cream} />
    </svg>
  );
}
