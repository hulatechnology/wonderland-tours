import Image from "next/image";
import Link from "next/link";
import type { Tour } from "@/data/types";
import { fromPrice } from "@/data/tours";
import { formatRand, formatUsd } from "@/lib/price";
import { ClockIcon } from "@/components/Icons";
import SectionTag, { Placeholder } from "@/components/SectionTag";

// featured: the wide card that spans two columns at the top of the tour grids
export default function TourCard({ tour, featured = false, number }: { tour: Tour; featured?: boolean; number?: string }) {
  const price = fromPrice(tour);
  const familyPrice = tour.options.find((o) => o.familyPrice)?.familyPrice;
  const labels = tour.options.map((o) => o.label);
  const duration = labels.every((l) => /day/i.test(l) && !/route|&/i.test(l))
    ? labels.join(" or ")
    : tour.options[0].hours.replace(/^Full day$/i, "Full day");

  return (
    <Link
      href={`/tours/${tour.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/15 transition hover:shadow-lg ${
        featured ? "sm:col-span-2 ring-2 ring-brand-honey/60" : ""
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-neutral-200 ${
          featured ? "aspect-[4/3] sm:aspect-[8/3]" : "aspect-[4/3]"
        }`}
      >
        {tour.image ? (
          <Image
            src={tour.image}
            alt={tour.name}
            fill
            sizes={featured ? "(max-width: 640px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            className="object-cover transition duration-700 group-hover:scale-105"
            style={tour.imagePosition ? { objectPosition: tour.imagePosition } : undefined}
          />
        ) : (
          <Placeholder n={number ?? ""} label="New photo to come" className="absolute inset-0 rounded-none" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-brand-honey px-3 py-1 text-xs font-bold text-brand-dark shadow-sm">
          {tour.tag}
        </span>
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <ClockIcon className="h-3.5 w-3.5" />
          {duration}
        </span>
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "p-6" : "p-5"}`}>
        <h3 className={`font-medium text-brand-dark ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          {number && <SectionTag n={number} />}
          {tour.name}
        </h3>
        <p className={`mt-2 text-sm text-neutral-600 ${featured ? "sm:text-base" : "line-clamp-2"}`}>{tour.tagline}</p>
        {familyPrice && (
          <span className="mt-3 self-start rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
            Family of 4: {formatRand(familyPrice)} (≈&nbsp;{formatUsd(familyPrice)})
          </span>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {price === null ? (
            <span className="rounded-full bg-brand-sand px-3.5 py-1.5 text-sm font-bold text-brand-accent ring-1 ring-brand-honey/50">Price on request</span>
          ) : (
            <div>
              <span className="inline-block rounded-full bg-brand-honey px-3.5 py-1.5 text-sm text-brand-dark">
                From <span className="text-base font-bold">{formatRand(price)}</span> pp
              </span>
              <span className="mt-1 block pl-3.5 text-xs font-medium text-neutral-500">≈&nbsp;{formatUsd(price)} pp</span>
            </div>
          )}
          <span className="shrink-0 rounded-full bg-brand-dark px-4 py-2 text-xs font-bold text-white transition group-hover:bg-brand-accent">
            View tour
          </span>
        </div>
      </div>
    </Link>
  );
}
