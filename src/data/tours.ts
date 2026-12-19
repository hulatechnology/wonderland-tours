import { formatUsd } from "@/lib/price";
import toursData from "@/content/tours.json";
import type { Tour } from "./types";

// The tours live in src/content/tours.json, which the admin (/admin) edits. Their order there is the
// order on the site. Stop times are estimates for the client to correct.

// Text can say {usd:100} where it wants the dollar price of R100, so it follows the exchange rate.
function fillDollarPrices<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(/\{usd:(\d+(?:\.\d+)?)\}/g, (_, zar) => formatUsd(Number(zar))) as T;
  }
  if (Array.isArray(value)) return value.map(fillDollarPrices) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillDollarPrices(v)])) as T;
  }
  return value;
}

// Every tour, hidden ones included
export const allTours: Tour[] = fillDollarPrices(toursData as Tour[]);

// The tours shown on the site
export const tours: Tour[] = allTours.filter((t) => !t.hidden);

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export function fromPrice(tour: Tour): number | null {
  const prices = tour.options.map((o) => o.fromZAR).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}
