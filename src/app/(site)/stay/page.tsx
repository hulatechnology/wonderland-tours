import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuestGallery from "@/components/GuestGallery";
import { TagRow } from "@/components/SectionTag";
import { formatRand, formatUsd, USD_NOTE } from "@/lib/price";
import { waLink } from "@/lib/whatsapp";
import { stay } from "@/lib/content";

export const metadata: Metadata = {
  title: `${stay.name}, Muizenberg | Cape Wonderland Tours`,
  description: `${stay.name} is a self-catering loft apartment for solo travellers or couples, a few minutes' walk from the beach in Muizenberg, Cape Town. ${formatRand(stay.nightlyZAR)} per night.`,
  alternates: { canonical: "/stay" },
};

const NIGHTLY_ZAR = stay.nightlyZAR;

const STAY_MESSAGE = `Hi Cape Wonderland Tours! I'd like to ask about staying at ${stay.name}.`;

export default function StayPage() {
  return (
    <div>
      <section className="bg-brand-sand">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-[1fr_380px] md:gap-14 md:py-14">
          <div>
            <TagRow n="6.1" />
            <h1 className="text-4xl font-medium text-brand-dark sm:text-5xl">{stay.name}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-700">
              {stay.subtitle}
            </p>
          </div>
          <div className="relative order-first mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl md:order-none md:max-w-none">
            <Image
              src={stay.heroPhoto}
              alt={stay.name}
              fill
              priority
              quality={95}
              sizes="(min-width: 768px) 380px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-12">
          <div>
            <TagRow n="6.2" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">About the space</h2>
            <div className="space-y-4 text-lg leading-relaxed text-neutral-700">
              {stay.aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div>
            <TagRow n="6.3" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">Photos</h2>
            <GuestGallery photos={stay.photos} />
          </div>

          <div>
            <TagRow n="6.4" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">What the studio includes</h2>
            <dl className="grid gap-3 sm:grid-cols-2">
              {stay.rooms.map((r, i) => (
                <div key={i} className="rounded-2xl bg-brand-sand p-5">
                  <dt className="font-semibold text-brand-dark">{r.name}</dt>
                  <dd className="mt-1 text-neutral-700">{r.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <TagRow n="6.6" />
            <h2 className="mb-4 text-2xl font-medium text-brand-dark">Location and what&apos;s nearby</h2>
            <p className="text-lg leading-relaxed text-neutral-700">{stay.nearbyText}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {stay.nearby.map((n, i) => (
                <li key={i} className="rounded-full bg-brand-sand px-4 py-1.5 text-sm font-semibold text-brand-dark">
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              {stay.nearbyMore}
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
            <p className="text-sm font-semibold text-brand-dark">{`Minimum stay: ${stay.minNights} ${stay.minNights === 1 ? "night" : "nights"}`}</p>
            {(stay.checkIn.trim() || stay.checkOut.trim()) && (
              <p className="text-sm font-semibold text-brand-dark">
                {stay.checkIn.trim() && <span className="block">Check-in from {stay.checkIn.trim()}</span>}
                {stay.checkOut.trim() && <span className="block">Check-out by {stay.checkOut.trim()}</span>}
              </p>
            )}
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
