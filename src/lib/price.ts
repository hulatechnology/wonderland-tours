export function formatRand(zar: number): string {
  return `R${zar.toLocaleString("en-US")}`;
}

// Rand per US dollar, used for the approximate dollar prices. Mid-market rate on 17 December 2026.
// Update this one number when the rate moves; every dollar price on the site follows it.
const ZAR_PER_USD = 17.7;

// Approximate dollar equivalent, to the nearest dollar: "US$124"
export function formatUsd(zar: number): string {
  return `US$${Math.round(zar / ZAR_PER_USD).toLocaleString("en-US")}`;
}

export const USD_NOTE = "Prices are charged in rand. US dollar amounts are approximate and change with the exchange rate.";

// Pricing rules as written on the client's current site. Shown as text, not used to work out totals,
// until the client confirms how the discounts combine.
export const PRICING_RULES = [
  "Prices are per person, with a minimum of 2 people.",
  "Groups of more than 2 adults get 20% off.",
  "Children under 13 pay half price.",
  "A single traveller pays an 80% supplement.",
  "Pickup is free in the Cape Town city centre (CBD). A small surcharge applies further out.",
];

// Short versions of the rules above, shown as green chips because they're selling points
export const DISCOUNT_CHIPS = ["Kids under 13 half price", "20% off 3+ adults", "Free CBD pickup"];
