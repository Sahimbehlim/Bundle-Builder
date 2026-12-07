import { cn } from "../lib/cn";
import { formatMoney } from "../lib/format";

interface PriceDisplayProps {
  price: number;
  comparePrice?: number;
  /** Appended to each amount, e.g. "/mo". */
  suffix?: string;
  /** "card" matches the product cards, "review" matches the review panel. */
  tone: "card" | "review";
  className?: string;
}

export function PriceDisplay({
  price,
  comparePrice,
  suffix = "",
  tone,
  className,
}: PriceDisplayProps) {
  const isFree = price === 0;
  const showCompare = comparePrice !== undefined && comparePrice !== price;

  return (
    <span className={cn("flex flex-col", className)}>
      {showCompare && (
        <s
          className={
            tone === "card" ? "price-card-compare" : "price-review-compare"
          }
        >
          <span className="sr-only">Was </span>
          {formatMoney(comparePrice)}
          {suffix}
        </s>
      )}
      <span
        className={
          tone === "card" ? "price-card-current" : "price-review-current"
        }
      >
        {isFree ? "FREE" : `${formatMoney(price)}${suffix}`}
      </span>
    </span>
  );
}
