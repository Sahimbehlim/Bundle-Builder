export type CategoryId = "cameras" | "sensors" | "accessories" | "plan";

export interface Category {
  id: CategoryId;
  label: string;
  /** Optional longer label used on small screens (e.g. "Home Monitoring Plan"). */
  mobileLabel?: string;
}

export interface Step {
  id: string;
  title: string;
  /** Path relative to src/assets/images. */
  icon: string;
  nextLabel?: string;
}

export interface Variant {
  id: string;
  label: string;
  /** Path relative to src/assets/images. Used for the chip swatch and the card image. */
  image: string;
}

export interface Pricing {
  price: number;
  comparePrice?: number;
}

export interface Product extends Pricing {
  id: string;
  step: string;
  category: CategoryId;
  title: string;
  description: string;
  learnMoreUrl?: string;
  badge?: string;
  image: string;
  reviewImage?: string;
  variants?: Variant[];
  /** Shown after prices, e.g. "/mo". */
  priceSuffix?: string;
  /** Max quantity per line. Defaults to DEFAULT_MAX_QTY. */
  maxQty?: number;
  /** Required items: stepper is shown but disabled. */
  locked?: boolean;
  /** Set to false to hide the stepper on the review line (e.g. plan). */
  showReviewStepper?: boolean;
  /** Unit pricing used by the review panel when the design differs from the card. */
  reviewPricing?: Pricing;
}

export interface ShippingConfig {
  label: string;
  icon: string;
  price: number;
}

export interface GuaranteeConfig {
  image: string;
  title: string;
  text: string;
}

export interface SavedSystem {
  /** Keyed by line key: "productId" or "productId:variantId". */
  quantities: Record<string, number>;
  /** productId -> variantId currently selected on the card. */
  activeVariants: Record<string, string>;
  openStep: string | null;
}

export type BundleState = SavedSystem;

export interface BundleData {
  steps: Step[];
  categories: Category[];
  products: Product[];
  shipping: ShippingConfig;
  guarantee: GuaranteeConfig;
  financing: { monthlyFrom: number };
  seed: SavedSystem;
}

export interface CartLine {
  key: string;
  product: Product;
  variant?: Variant;
  quantity: number;
  /** Unit pricing for the review panel. */
  pricing: Pricing;
  showVariantLabel: boolean;
}

/** All values in cents to avoid floating point drift. */
export interface Totals {
  total: number;
  original: number;
  savings: number;
}
