# Bundle Builder

A multi-step security-system bundle builder (4-step accordion + live review panel), built with
**React 19 + TypeScript + Vite + Tailwind CSS v4**. All state is plain local React state
(`useReducer` / `useState`), with no Redux, Context or external state library.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

## Decisions

- **Data-driven.** Nothing is hardcoded per product. Add a product, variant or step in
  `products.json` and the card, counters and review line appear.
- **Quantity per line.** Quantities live in `Record<lineKey, number>` where
  `lineKey = productId:variantId` (or just `productId` without variants). Each variant has its own
  count; the card's stepper edits the _active_ variant; the review panel renders every line with qty > 0.
  Card and review steppers dispatch the same action, so they are always in sync.
- **"N selected"** counts distinct products with any variant above zero.
- **Money in integer cents** to avoid floating-point drift.
- **Persistence.** "Save my system for later" writes quantities, active variants and the open step to
  `localStorage` (versioned key). On load the saved system wins over the seed. Stored data is
  validated against the catalogue, and storage failures (private mode, quota) show an error message.
  Nothing is saved until the link is clicked.
- **Responsive.** Three Figma layouts: phone (single column), stacked tablet/laptop (5 cards per row,
  review panel in two columns), and two-column desktop (≥ 1280px, 2 cards per row, sticky review
  panel). Product cards also use a CSS **container query**: whenever a card is wide enough it switches to
  the horizontal layout (image left) regardless of the viewport.
- **Accessibility.** Accordion buttons use `aria-expanded`/`aria-controls`, variant chips are a
  `radiogroup`, steppers have labels, and save/checkout messages are `aria-live`.

## Notes and tradeoffs

- **Cam Pan v3 pricing.** In the Figma, the card shows $34.98 each (compare $39.98) but the review panel
  shows $47.98 for two (compare $57.98), which only matches the $187.89 total if the unit price is
  $23.99. To load exactly like the design, that product has a `reviewPricing` override in the JSON.
  Delete it to make the review panel use the card price.
- **Steps 2–4 content.** Only the Step 1 cards were in the design files I had, so the descriptions for
  Cam Unlimited, the sensors and the MicroSD card are placeholder copy; prices come from the review panel.
- **Required hub.** `locked: true` keeps its stepper visible but disabled.
- **Financing badge** ("as low as $19.19/mo") is a static value from the JSON; the design gives no formula.
- **SemiBold (600)** has no Gilroy file, so it maps to Gilroy Bold.
- **Collapsed steps** show their "N selected" count on small screens only, matching the mobile frame;
  on desktop only the open step shows it.
- Checkout shows an inline confirmation message only.
- Not done: the optional backend/API bonus
