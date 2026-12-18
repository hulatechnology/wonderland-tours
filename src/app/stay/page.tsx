import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuestGallery from "@/components/GuestGallery";
import { TagRow } from "@/components/SectionTag";
import type { Photo } from "@/data/types";
import { formatRand, formatUsd, USD_NOTE } from "@/lib/price";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Red Stone Studio, Muizenberg | Cape Wonderland Tours",
  description:
    "Red Stone Studio is a self-catering loft apartment for solo travellers or couples, a few minutes' walk from the beach in Muizenberg, Cape Town. R1,000 per night.",
  alternates: { canonical: "/stay" },
};

const NIGHTLY_ZAR = 1000;

const STAY_MESSAGE = "Hi Cape Wonderland Tours! I'd like to ask about staying at Red Stone Studio.";

const PHOTOS: Photo[] = [
  { src: "/images/stay/bedroom.jpg", alt: "Double bed with yellow and protea cushions", place: "Bedroom" },
  { src: "/images/stay/kitchenette.jpg", alt: "Kitchenette with fridge, gas hob and sink", place: "Kitchenette" },
  { src: "/images/stay/dining.jpg", alt: "Dining table for two beside the kitchen counter", place: "Dining area", position: "85% 50%" },
  { src: "/images/stay/dressing-table.jpg", alt: "White desk and mirror next to the bed", place: "Reading and study nook" },
  { src: "/images/stay/bedroom-tv.jpg", alt: "Bedroom with wall-mounted TV, chest of drawers and cupboard", place: "Bedroom and TV", position: "40% 50%" },
  { src: "/images/stay/bathroom.jpg", alt: "Bathroom with basin, toilet and shower", place: "Bathroom" },
  { src: "/images/stay/shower.jpg", alt: "Basin and glass-doored shower", place: "Shower" },
  { src: "/images/stay/stairs.jpg", alt: "Carpeted stairs leading up to the studio", place: "Stairs to the studio" },
  { src: "/images/stay/entrance.jpg", alt: "Front door in a red brick wall, with potted plants", place: "Front door" },
];

const ROOMS = [
  { name: "Bedroom", detail: "Double bed, two reading/study nooks and a TV" },
  { name: "Living area", detail: "Fully equipped kitchenette, lounge with a sleeper couch, and dining area" },
  { name: "Bathroom", detail: "Shower and toilet" },
  { name: "Outdoor space", detail: "Shared with the host" },
];

const NEARBY = ["Surfers Corner", "Coffee shops", "Restaurants", "Supermarket", "Launderette"];

export default function StayPage() {
  return (
    <div>
      <section className="relative flex h-[320px] items-end overflow-hidden bg-brand-dark text-white sm:h-[380px]">
        <Image
          src="/images/stay/bedroom.jpg"
          alt="The bedroom at Red Stone Studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_48%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-28">
          <TagRow n="6.1" />
          <h1 className="text-4xl font-medium sm:text-5xl">Red Stone Studio</h1>
          <p className="mt-3 max-w-xl text-lg text-white/85">
            A self-catering loft in Muizenberg, a few minutes&apos; walk from the beach.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-12">
          <div>
            <TagRow n="6.2" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">About the space</h2>
            <div className="space-y-4 text-lg leading-relaxed text-neutral-700">
              <p>
                Red Stone Studio is a fully equipped, self-catering loft apartment located just a few
                minutes&apos; walk from the beach. It is approximately 38 m² in total and is an ideal
                retreat for solo travellers or couples.
              </p>
              <p>
                The studio is on the first level. Guests enter privately through the front gate and
                front door, with a flight of stairs leading up to the studio.
              </p>
            </div>
          </div>

          <div>
            <TagRow n="6.3" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">Photos</h2>
            <GuestGallery photos={PHOTOS} />
          </div>

          <div>
            <TagRow n="6.4" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">What the studio includes</h2>
            <dl className="grid gap-3 sm:grid-cols-2">
              {ROOMS.map((r) => (
                <div key={r.name} className="rounded-2xl bg-brand-sand p-5">
                  <dt className="font-semibold text-brand-dark">{r.name}</dt>
                  <dd className="mt-1 text-neutral-700">{r.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <TagRow n="6.6" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">Location and what&apos;s nearby</h2>
            <p className="text-lg leading-relaxed text-neutral-700">All within a 10-minute walk:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {NEARBY.map((n) => (
                <li key={n} className="rounded-full bg-brand-sand px-4 py-1.5 text-sm font-semibold text-brand-dark">
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              You can also explore nearby Zandvlei and mountain paths featuring views of False Bay.
            </p>
          </div>
        </div>

        <aside className="order-first md:order-none">
          <div className="space-y-5 rounded-2xl bg-brand-sand p-6 md:sticky md:top-24">
            <TagRow n="6.5" />
            <p className="text-brand-dark">
              <span className="text-3xl font-semibold">{formatRand(NIGHTLY_ZAR)}</span> per night
              <span className="block text-sm font-medium">≈&nbsp;{formatUsd(NIGHTLY_ZAR)} per night</span>
            </p>
            <p className="text-sm font-semibold text-brand-dark">Minimum stay: 2 nights</p>
            <p className="text-xs text-neutral-600">{USD_NOTE}</p>
            <a
              href={waLink(STAY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full bg-brand-honey px-6 py-3 text-center text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark"
            >
              Ask about staying on WhatsApp
            </a>
            <Link href="/tours" className="block text-center text-sm font-semibold text-brand-accent hover:underline">
              Add a tour to your stay
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
