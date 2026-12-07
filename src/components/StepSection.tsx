import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { getImage } from "../lib/assets";
import type { Step } from "../types";
import { ChevronIcon } from "./Icons";

interface StepSectionProps {
  step: Step;
  index: number;
  total: number;
  isOpen: boolean;
  selectedCount: number;
  nextLabel?: string;
  onToggle: () => void;
  onNext?: () => void;
  children: ReactNode;
}

export function StepSection({
  step,
  index,
  total,
  isOpen,
  selectedCount,
  nextLabel,
  onToggle,
  onNext,
  children,
}: StepSectionProps) {
  const headerId = `step-header-${step.id}`;
  const panelId = `step-panel-${step.id}`;
  const showCount = isOpen || selectedCount > 0;

  return (
    <section
      className={cn(
        isOpen ? "md:rounded-xl bg-panel" : "border-b border-body/40",
      )}
    >
      <p className="eyebrow border-b border-body/40 px-4 pt-3 pb-2">
        Step {index + 1} of {total}
      </p>

      <h2>
        <button
          id={headerId}
          type="button"
          className="flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left md:py-5"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <img
            src={getImage(step.icon)}
            alt=""
            className="size-6 shrink-0 md:size-8 xl:size-7"
          />
          <span className="step-title">{step.title}</span>

          <span className="ml-auto flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand md:text-[15px]">
            {showCount && (
              // Desktop only shows the count on the open step; small screens show it on every step.
              <span className={cn(!isOpen && "md:hidden")}>
                {selectedCount} selected
              </span>
            )}
            <ChevronIcon open={isOpen} />
          </span>
        </button>
      </h2>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        hidden={!isOpen}
      >
        <div className="px-3 pt-1 pb-5 md:px-4">
          {children}
          {nextLabel && onNext && (
            <button type="button" className="btn-next" onClick={onNext}>
              {nextLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
