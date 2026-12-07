import { cn } from '../lib/cn'
import { getImage } from '../lib/assets'
import { getMaxQty, toCents } from '../lib/cart'
import type { CartLine, Product } from '../types'
import { PriceDisplay } from './PriceDisplay'
import { QuantityStepper } from './QuantityStepper'

interface ReviewLineItemProps {
  line: CartLine
  onChangeQuantity: (product: Product, variantId: string | undefined, delta: 1 | -1) => void
}

export function ReviewLineItem({ line, onChangeQuantity }: ReviewLineItemProps) {
  const { product, variant, quantity, pricing, showVariantLabel } = line
  const isPlan = product.category === 'plan'
  const name = showVariantLabel && variant ? `${product.title} (${variant.label})` : product.title

  const [firstWord, ...rest] = product.title.split(' ')
  const lineTotal = (dollars: number | undefined) =>
    dollars === undefined ? undefined : (toCents(dollars) * quantity) / 100

  return (
    <li className="flex items-center gap-3 py-2">
      <img
        src={getImage(product.reviewImage ?? variant?.image ?? product.image)}
        alt=""
        className={cn('size-10 shrink-0 rounded object-contain md:size-11', !isPlan && 'bg-white p-0.5')}
      />

      <span className={cn('min-w-0 flex-1 text-[15px] leading-tight font-medium text-ink md:text-base', isPlan && 'text-lg font-bold')}>
        {isPlan ? (
          <>
            <span className="text-black">{firstWord}</span> <span className="text-brand">{rest.join(' ')}</span>
          </>
        ) : (
          name
        )}
      </span>

      {product.showReviewStepper !== false && (
        <QuantityStepper
          quantity={quantity}
          max={getMaxQty(product)}
          label={name}
          disabled={product.locked}
          onDecrease={() => onChangeQuantity(product, variant?.id, -1)}
          onIncrease={() => onChangeQuantity(product, variant?.id, 1)}
        />
      )}

      <PriceDisplay
        tone="review"
        price={lineTotal(pricing.price) ?? 0}
        comparePrice={lineTotal(pricing.comparePrice)}
        suffix={product.priceSuffix}
        // Stacked on phones and in the narrow desktop column, inline in the wide stacked layout.
        className="min-w-[68px] shrink-0 flex-col items-end md:flex-row md:items-baseline md:gap-1.5 xl:flex-col xl:items-end xl:gap-0"
      />
    </li>
  )
}
