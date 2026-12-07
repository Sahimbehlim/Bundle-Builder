import { MinusIcon, PlusIcon } from './Icons'

interface QuantityStepperProps {
  quantity: number
  max: number
  /** Accessible name of the thing being counted, e.g. "Wyze Cam v4". */
  label: string
  disabled?: boolean
  onDecrease: () => void
  onIncrease: () => void
}

export function QuantityStepper({ quantity, max, label, disabled = false, onDecrease, onIncrease }: QuantityStepperProps) {
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        className="stepper-btn"
        onClick={onDecrease}
        disabled={disabled || quantity <= 0}
        aria-label={`Decrease quantity of ${label}`}
      >
        <MinusIcon />
      </button>
      <span className="stepper-value" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="stepper-btn"
        onClick={onIncrease}
        disabled={disabled || quantity >= max}
        aria-label={`Increase quantity of ${label}`}
      >
        <PlusIcon />
      </button>
    </div>
  )
}
