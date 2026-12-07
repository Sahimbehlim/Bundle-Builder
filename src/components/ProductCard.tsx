import { cn } from "../lib/cn";
import { getImage } from "../lib/assets";
import {
  getActiveVariant,
  getMaxQty,
  getQuantity,
  isProductSelected,
} from "../lib/cart";
import type { BundleState, Product } from "../types";
import { PriceDisplay } from "./PriceDisplay";
import { QuantityStepper } from "./QuantityStepper";
import { VariantChips } from "./VariantChips";

interface ProductCardProps {
  product: Product;
  state: BundleState;
  onChangeQuantity: (
    product: Product,
    variantId: string | undefined,
    delta: 1 | -1,
  ) => void;
  onSelectVariant: (productId: string, variantId: string) => void;
}

export function ProductCard({
  product,
  state,
  onChangeQuantity,
  onSelectVariant,
}: ProductCardProps) {
  const activeVariant = getActiveVariant(product, state.activeVariants);
  const quantity = getQuantity(state.quantities, product, activeVariant?.id);
  const selected = isProductSelected(state.quantities, product);

  // The first variant is the "main" shot; other variants swap in their own photo.
  const isDefaultVariant =
    !activeVariant || activeVariant.id === product.variants?.[0].id;
  const image = getImage(
    isDefaultVariant ? product.image : activeVariant.image,
  );

  return (
    // The wrapper is a size container: the card switches to a horizontal layout
    // (image left, details right) whenever it is wide enough, whatever the viewport.
    <div className="@container h-full">
      <article
        aria-label={product.title}
        className={cn(
          "relative flex h-full flex-col gap-3 rounded-lg border-2 bg-white p-3 pt-10 transition-colors md:p-4 md:pt-12",
          "@min-[340px]:flex-row @min-[340px]:items-center @min-[340px]:gap-4 @min-[340px]:pt-4",
          selected ? "border-brand" : "border-transparent",
        )}
      >
        {product.badge && <span className="badge-save">{product.badge}</span>}

        <div className="flex h-28 shrink-0 items-center justify-center @min-[340px]:h-32 @min-[340px]:w-[110px]">
          <img
            src={image}
            alt={
              activeVariant
                ? `${product.title}, ${activeVariant.label}`
                : product.title
            }
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5 self-stretch @min-[340px]:justify-center">
          <h3 className="card-title">{product.title}</h3>

          <p className="card-desc">
            {product.description}{" "}
            <a
              href={product.learnMoreUrl ?? "#"}
              className="link-learn-more"
              onClick={(e) => e.preventDefault()}
            >
              Learn More
            </a>
          </p>

          {product.variants && activeVariant && (
            <VariantChips
              productTitle={product.title}
              variants={product.variants}
              activeVariantId={activeVariant.id}
              onSelect={(variantId) => onSelectVariant(product.id, variantId)}
            />
          )}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 pt-1">
            <QuantityStepper
              quantity={quantity}
              max={getMaxQty(product)}
              label={
                activeVariant
                  ? `${product.title} (${activeVariant.label})`
                  : product.title
              }
              disabled={product.locked}
              onDecrease={() =>
                onChangeQuantity(product, activeVariant?.id, -1)
              }
              onIncrease={() => onChangeQuantity(product, activeVariant?.id, 1)}
            />
            <PriceDisplay
              tone="card"
              price={product.price}
              comparePrice={product.comparePrice}
              suffix={product.priceSuffix}
              className="items-baseline"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
