import type { BundleData, BundleState, Product } from "../types";
import { ProductCard } from "./ProductCard";
import { StepSection } from "./StepSection";

interface BuilderStepsProps {
  data: BundleData;
  state: BundleState;
  selectedCount: (stepId: string) => number;
  onToggleStep: (stepId: string) => void;
  onOpenStep: (stepId: string) => void;
  onChangeQuantity: (
    product: Product,
    variantId: string | undefined,
    delta: 1 | -1,
  ) => void;
  onSelectVariant: (productId: string, variantId: string) => void;
}

/**
 * Card grid per breakpoint (Figma frames):
 *  - mobile: 1 column · sm: 2 · md: 3 · lg (stacked tablet layout): 5 in a row
 *  - xl (two-column desktop): 2 per row, an odd last card is centred
 */
const GRID =
  "grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-3 xl:grid-cols-2 xl:gap-4 " +
  "xl:[&>:last-child:nth-child(odd)]:col-span-2 xl:[&>:last-child:nth-child(odd)]:w-[calc(50%_-_8px)] " +
  "xl:[&>:last-child:nth-child(odd)]:justify-self-center";

export function BuilderSteps({
  data,
  state,
  selectedCount,
  onToggleStep,
  onOpenStep,
  onChangeQuantity,
  onSelectVariant,
}: BuilderStepsProps) {
  return (
    <div className="flex flex-col md:gap-4 xl:min-h-0 xl:overflow-y-auto xl:pr-2 no-scrollbar">
      {data.steps.map((step, index) => {
        const next = data.steps[index + 1];

        return (
          <StepSection
            key={step.id}
            step={step}
            index={index}
            total={data.steps.length}
            isOpen={state.openStep === step.id}
            selectedCount={selectedCount(step.id)}
            nextLabel={step.nextLabel}
            onToggle={() => onToggleStep(step.id)}
            onNext={next ? () => onOpenStep(next.id) : undefined}
          >
            <div className={GRID}>
              {data.products
                .filter((product) => product.step === step.id)
                .map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    state={state}
                    onChangeQuantity={onChangeQuantity}
                    onSelectVariant={onSelectVariant}
                  />
                ))}
            </div>
          </StepSection>
        );
      })}
    </div>
  );
}
