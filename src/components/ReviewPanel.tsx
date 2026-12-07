import { useState } from "react";
import type { SaveStatus } from "../hooks/useBundle";
import { getImage } from "../lib/assets";
import { formatCents, formatMoney } from "../lib/format";
import type { BundleData, CartLine, Product, Totals } from "../types";
import { PriceDisplay } from "./PriceDisplay";
import { ReviewLineItem } from "./ReviewLineItem";

interface ReviewPanelProps {
  data: BundleData;
  lines: CartLine[];
  totals: Totals;
  saveStatus: SaveStatus;
  onChangeQuantity: (
    product: Product,
    variantId: string | undefined,
    delta: 1 | -1,
  ) => void;
  onSave: () => void;
}

export function ReviewPanel({
  data,
  lines,
  totals,
  saveStatus,
  onChangeQuantity,
  onSave,
}: ReviewPanelProps) {
  const [checkedOut, setCheckedOut] = useState(false);
  const isEmpty = lines.length === 0;
  const { shipping, guarantee, financing } = data;

  const guaranteeBadge = (className: string) => (
    <img
      src={getImage(guarantee.image)}
      alt="100% Wyze satisfaction guarantee"
      className={className}
    />
  );
  const financingBadge = (className: string) => (
    <span className={`badge-financing ${className}`}>
      as low as {formatMoney(financing.monthlyFrom)}/mo
    </span>
  );

  return (
    <aside
      aria-label="Review your security system"
      className="bg-panel px-4 pt-5 pb-6 md:rounded-xl md:px-8 md:pt-8 md:pb-8 xl:min-h-0 xl:overflow-y-auto xl:px-5 no-scrollbar"
    >
      {/* Wide stacked layout: list on the left, summary on the right. Otherwise one column. */}
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10 xl:grid-cols-1 xl:gap-6">
        <div>
          <p className="eyebrow lg:max-xl:hidden">Review</p>
          <h2 className="panel-title mt-4 lg:max-xl:mt-0">
            Your security system
          </h2>
          <p className="panel-subtitle mt-2">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>

          {isEmpty ? (
            <p className="mt-6 border-t border-divider pt-6 text-sm font-medium text-body">
              Your system is empty. Add a camera to get started.
            </p>
          ) : (
            <div className="mt-4">
              {data.categories.map((category) => {
                const categoryLines = lines.filter(
                  (line) => line.product.category === category.id,
                );
                if (categoryLines.length === 0) return null;

                return (
                  <section
                    key={category.id}
                    className="border-t border-divider pt-3 pb-2"
                  >
                    <h3 className="group-label">
                      {category.mobileLabel ? (
                        <>
                          <span className="md:hidden">
                            {category.mobileLabel}
                          </span>
                          <span className="hidden md:inline">
                            {category.label}
                          </span>
                        </>
                      ) : (
                        category.label
                      )}
                    </h3>
                    <ul>
                      {categoryLines.map((line) => (
                        <ReviewLineItem
                          key={line.key}
                          line={line}
                          onChangeQuantity={onChangeQuantity}
                        />
                      ))}
                    </ul>
                  </section>
                );
              })}

              <div className="flex items-center gap-3 border-t border-divider py-3">
                <img
                  src={getImage(shipping.icon)}
                  alt=""
                  className="size-10 shrink-0 rounded bg-white p-1 md:size-11"
                />
                <span className="min-w-0 flex-1 text-[15px] font-medium text-ink md:text-base">
                  {shipping.label}
                </span>
                <PriceDisplay
                  tone="review"
                  price={0}
                  comparePrice={shipping.price}
                  className="min-w-[68px] shrink-0 flex-col items-end md:flex-row md:items-baseline md:gap-1.5 xl:flex-col xl:items-end xl:gap-0"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 lg:pt-1">
          {/* Wide layout only: badge with the returns copy */}
          <div className="hidden items-center gap-4 lg:flex xl:hidden">
            {guaranteeBadge("size-20 shrink-0")}
            <div>
              <p className="text-lg font-semibold text-title">
                {guarantee.title}
              </p>
              <p className="mt-2 text-[15px] leading-snug font-medium text-desc">
                {guarantee.text}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 lg:items-end xl:items-center">
            {guaranteeBadge(
              "size-[72px] shrink-0 md:size-20 lg:hidden xl:block",
            )}
            {financingBadge("hidden lg:inline-block xl:hidden")}

            <div className="flex flex-col items-end gap-1.5">
              {financingBadge("lg:hidden xl:inline-block")}
              <p
                className="flex items-baseline gap-2"
                aria-label={`Total ${formatCents(totals.total)}`}
              >
                {totals.savings > 0 && (
                  <s className="text-lg font-medium text-body md:text-xl">
                    {formatCents(totals.original)}
                  </s>
                )}
                <span className="text-[26px] leading-none font-bold text-brand md:text-[28px]">
                  {formatCents(totals.total)}
                </span>
              </p>
            </div>
          </div>

          {totals.savings > 0 && (
            <p className="savings-note">
              Congrats! You’re saving {formatCents(totals.savings)} on your
              security bundle!
            </p>
          )}

          <button
            type="button"
            className="btn-checkout"
            disabled={isEmpty}
            onClick={() => setCheckedOut(true)}
          >
            Checkout
          </button>

          <div
            className="flex flex-col items-center gap-1.5"
            aria-live="polite"
          >
            <button type="button" className="btn-save-later" onClick={onSave}>
              Save my system for later
            </button>
            {saveStatus === "saved" && (
              <p className="text-xs font-medium text-success">
                Saved. We’ll restore it when you come back.
              </p>
            )}
            {saveStatus === "error" && (
              <p className="text-xs font-medium text-sale">
                Couldn’t save: browser storage is unavailable.
              </p>
            )}
            {checkedOut && (
              <p className="text-center text-xs font-medium text-body">
                Thanks! Checkout isn’t connected in this prototype.
              </p>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
