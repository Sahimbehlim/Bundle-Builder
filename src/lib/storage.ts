import type { BundleData, SavedSystem } from "../types";
import { DEFAULT_MAX_QTY, lineKey } from "./cart";

const STORAGE_KEY = "bundle-builder:saved-system";
const STORAGE_VERSION = 1;

export function saveSystem(system: SavedSystem): boolean {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: STORAGE_VERSION, ...system }),
    );
    return true;
  } catch {
    // Storage can be full, blocked (private mode) or disabled.
    return false;
  }
}

/**
 * Reads the saved system and validates it against the current catalogue, so stale or
 * hand-edited storage can never put the UI into an impossible state.
 */
export function loadSystem(data: BundleData): SavedSystem | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== STORAGE_VERSION) return null;

    const quantities: SavedSystem["quantities"] = {};
    const activeVariants: SavedSystem["activeVariants"] = {};
    const storedQuantities = isRecord(parsed.quantities)
      ? parsed.quantities
      : {};
    const storedVariants = isRecord(parsed.activeVariants)
      ? parsed.activeVariants
      : {};

    for (const product of data.products) {
      const max = product.maxQty ?? DEFAULT_MAX_QTY;

      for (const variant of product.variants ?? [undefined]) {
        const key = lineKey(product.id, variant?.id);
        const qty = storedQuantities[key];
        if (typeof qty === "number" && Number.isInteger(qty) && qty > 0) {
          quantities[key] = Math.min(qty, max);
        }
      }

      const variantId = storedVariants[product.id];
      if (product.variants?.some((v) => v.id === variantId)) {
        activeVariants[product.id] = variantId as string;
      }
    }

    const openStep =
      parsed.openStep === null ||
      data.steps.some((s) => s.id === parsed.openStep)
        ? (parsed.openStep as string | null)
        : null;

    return { quantities, activeVariants, openStep };
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
