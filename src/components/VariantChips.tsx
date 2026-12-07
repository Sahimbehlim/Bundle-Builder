import { getImage } from '../lib/assets'
import type { Variant } from '../types'

interface VariantChipsProps {
  productTitle: string
  variants: Variant[]
  activeVariantId: string
  onSelect: (variantId: string) => void
}

export function VariantChips({ productTitle, variants, activeVariantId, onSelect }: VariantChipsProps) {
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`${productTitle} color`}>
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          role="radio"
          aria-checked={variant.id === activeVariantId}
          className="chip"
          onClick={() => onSelect(variant.id)}
        >
          <img src={getImage(variant.image)} alt="" className="size-4 object-contain" loading="lazy" />
          {variant.label}
        </button>
      ))}
    </div>
  )
}
