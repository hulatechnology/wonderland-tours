import settingsData from "@/content/settings.json";
import type { Settings } from "@/data/types";

// Prices, the exchange rate and the pricing rules are edited in the admin (src/content/settings.json).
const settings = settingsData as Settings;

export function formatRand(zar: number): string {
  return `R${zar.toLocaleString("en-US")}`;
}

// Rand per US dollar, used for the approximate dollar prices
const ZAR_PER_USD = settings.zarPerUsd;

// Approximate dollar equivalent, to the nearest dollar: "US$124"
export function formatUsd(zar: number): string {
  return `US$${Math.round(zar / ZAR_PER_USD).toLocaleString("en-US")}`;
}

export const USD_NOTE = settings.usdNote;

// Pricing rules, shown as text, not used to work out totals
export const PRICING_RULES = settings.pricingRules;

// Short versions of the rules above, shown as green chips because they're selling points
export const DISCOUNT_CHIPS = settings.discountChips;
