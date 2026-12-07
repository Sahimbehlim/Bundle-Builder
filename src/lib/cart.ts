import type {
  BundleData,
  BundleState,
  CartLine,
  Pricing,
  Product,
  Totals,
  Variant,
} from "../types";

export const DEFAULT_MAX_QTY = 10;

/** Quantity key: "productId:variantId", or just "productId" when there are no variants. */
export const lineKey = (productId: string, variantId?: string): string =>
  variantId ? `${productId}:${variantId}` : productId;

export const toCents = (dollars: number): number => Math.round(dollars * 100);

export const getMaxQty = (product: Product): number =>
  product.maxQty ?? DEFAULT_MAX_QTY;

export function getActiveVariant(
  product: Product,
  activeVariants: BundleState["activeVariants"],
): Variant | undefined {
  if (!product.variants?.length) return undefined;
  return (
    product.variants.find((v) => v.id === activeVariants[product.id]) ??
    product.variants[0]
  );
}

export function getQuantity(
  quantities: BundleState["quantities"],
  product: Product,
  variantId?: string,
): number {
  return quantities[lineKey(product.id, variantId)] ?? 0;
}

/** A product is "selected" when any of its variants has a quantity above zero. */
export function isProductSelected(
  quantities: BundleState["quantities"],
  product: Product,
): boolean {
  if (!product.variants?.length) return getQuantity(quantities, product) > 0;
  return product.variants.some(
    (v) => getQuantity(quantities, product, v.id) > 0,
  );
}

/** Number of distinct products chosen in a step (variants of one product count once). */
export function countSelectedInStep(
  data: BundleData,
  quantities: BundleState["quantities"],
  stepId: string,
): number {
  return data.products.filter(
    (p) => p.step === stepId && isProductSelected(quantities, p),
  ).length;
}

/** Every line (product + variant) with quantity > 0, ordered by category, then product, then variant. */
export function buildCartLines(
  data: BundleData,
  quantities: BundleState["quantities"],
): CartLine[] {
  const lines: CartLine[] = [];

  for (const category of data.categories) {
    for (const product of data.products.filter(
      (p) => p.category === category.id,
    )) {
      const options: (Variant | undefined)[] = product.variants?.length
        ? product.variants
        : [undefined];
      const selected = options.filter(
        (variant) => getQuantity(quantities, product, variant?.id) > 0,
      );
      const pricing: Pricing = product.reviewPricing ?? {
        price: product.price,
        comparePrice: product.comparePrice,
      };

      for (const variant of selected) {
        lines.push({
          key: lineKey(product.id, variant?.id),
          product,
          variant,
          quantity: getQuantity(quantities, product, variant?.id),
          pricing,
          // Only label a variant when it's needed to tell lines apart.
          showVariantLabel:
            !!variant &&
            (selected.length > 1 || variant.id !== product.variants?.[0].id),
        });
      }
    }
  }

  return lines;
}

export function computeTotals(lines: CartLine[]): Totals {
  let total = 0;
  let original = 0;

  for (const { pricing, quantity } of lines) {
    total += toCents(pricing.price) * quantity;
    original += toCents(pricing.comparePrice ?? pricing.price) * quantity;
  }

  return { total, original, savings: original - total };
}
