export function formatRand(zar: number): string {
  return `R${zar.toLocaleString("en-US")}`;
}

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
