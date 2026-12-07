const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const formatMoney = (dollars: number): string => usd.format(dollars);
export const formatCents = (cents: number): string => usd.format(cents / 100);
