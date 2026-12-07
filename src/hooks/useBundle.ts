import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import {
  buildCartLines,
  computeTotals,
  countSelectedInStep,
  getMaxQty,
  lineKey,
} from "../lib/cart";
import { loadSystem, saveSystem } from "../lib/storage";
import type { BundleData, BundleState, Product } from "../types";

type Action =
  | {
      type: "CHANGE_QUANTITY";
      product: Product;
      variantId?: string;
      delta: 1 | -1;
    }
  | { type: "SELECT_VARIANT"; productId: string; variantId: string }
  | { type: "TOGGLE_STEP"; stepId: string }
  | { type: "OPEN_STEP"; stepId: string };

export type SaveStatus = "idle" | "saved" | "error";

function reducer(state: BundleState, action: Action): BundleState {
  switch (action.type) {
    case "CHANGE_QUANTITY": {
      const { product, variantId, delta } = action;
      if (product.locked) return state;

      const key = lineKey(product.id, variantId);
      const next = Math.min(
        Math.max((state.quantities[key] ?? 0) + delta, 0),
        getMaxQty(product),
      );
      const quantities = { ...state.quantities, [key]: next };
      if (next === 0) delete quantities[key];

      return { ...state, quantities };
    }
    case "SELECT_VARIANT":
      return {
        ...state,
        activeVariants: {
          ...state.activeVariants,
          [action.productId]: action.variantId,
        },
      };
    case "TOGGLE_STEP":
      return {
        ...state,
        openStep: state.openStep === action.stepId ? null : action.stepId,
      };
    case "OPEN_STEP":
      return { ...state, openStep: action.stepId };
  }
}

/** Saved system wins over the seed, so a returning shopper sees what they left. */
const createInitialState = (data: BundleData): BundleState =>
  loadSystem(data) ?? data.seed;

/** All builder state lives here, in plain local React state (useReducer + useState). */
export function useBundle(data: BundleData) {
  const [state, dispatch] = useReducer(reducer, data, createInitialState);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  const lines = useMemo(
    () => buildCartLines(data, state.quantities),
    [data, state.quantities],
  );
  const totals = useMemo(() => computeTotals(lines), [lines]);

  const changeQuantity = useCallback(
    (product: Product, variantId: string | undefined, delta: 1 | -1) =>
      dispatch({ type: "CHANGE_QUANTITY", product, variantId, delta }),
    [],
  );
  const selectVariant = useCallback(
    (productId: string, variantId: string) =>
      dispatch({ type: "SELECT_VARIANT", productId, variantId }),
    [],
  );
  const toggleStep = useCallback(
    (stepId: string) => dispatch({ type: "TOGGLE_STEP", stepId }),
    [],
  );
  const openStep = useCallback(
    (stepId: string) => dispatch({ type: "OPEN_STEP", stepId }),
    [],
  );

  const save = useCallback(() => {
    setSaveStatus(saveSystem(state) ? "saved" : "error");
  }, [state]);

  // The confirmation message fades away on its own.
  useEffect(() => {
    if (saveStatus === "idle") return;
    const id = window.setTimeout(() => setSaveStatus("idle"), 3500);
    return () => window.clearTimeout(id);
  }, [saveStatus]);

  const selectedCount = useCallback(
    (stepId: string) => countSelectedInStep(data, state.quantities, stepId),
    [data, state.quantities],
  );

  return {
    state,
    lines,
    totals,
    saveStatus,
    selectedCount,
    changeQuantity,
    selectVariant,
    toggleStep,
    openStep,
    save,
  };
}
