import type { Metadata } from "next";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";
import SectionTag from "@/components/SectionTag";
import { pages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tours | Cape Wonderland Tours",
  description: "Private day tours of Cape Town and the Western Cape. Book any tour on WhatsApp.",
  alternates: { canonical: "/tours" },
};

export default function ToursPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-medium text-brand-dark"><SectionTag n="3" />{pages.tours.heading}</h1>
      <p className="mt-3 max-w-2xl text-neutral-600">
        {pages.tours.text}
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...tours].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).map((tour) => (
          <TourCard key={tour.slug} tour={tour} featured={tour.featured} number={`3.${tours.indexOf(tour) + 1}`} />
        ))}
      </div>
    </div>
  );
}
