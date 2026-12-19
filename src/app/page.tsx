import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TourCard from "@/components/TourCard";
import { tours, fromPrice } from "@/data/tours";
import { formatRand, formatUsd } from "@/lib/price";
import { PeopleIcon, CarIcon, PinIcon } from "@/components/Icons";
import { waLink, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";
import SectionTag, { TagRow } from "@/components/SectionTag";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const REASONS = [
  { Icon: PeopleIcon, lead: "Private,", title: "just your group", body: "Private tours for 2 to 4 people in an air-conditioned vehicle, and group tours of up to 12." },
  { Icon: CarIcon, lead: "Free", title: "city-centre pickup", body: "We collect you from your hotel in the Cape Town CBD, and further out for a small surcharge." },
  { Icon: PinIcon, lead: "Your day,", title: "your way", body: "Linger where you love it, skip what you don't. Every tour can be personalised." },
];

const STEPS = [
  { title: "Pick a tour", body: "Choose your tour, date and group size." },
  { title: "Send it on WhatsApp", body: "Your booking details fill in automatically. Just tap send." },
  { title: "We confirm", body: "Andre confirms your date and pickup time, and you're set." },
];

export default function Home() {
  const lowest = Math.min(...tours.map(fromPrice).filter((p): p is number => p !== null));

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[520px] items-end sm:h-[620px] overflow-hidden bg-brand-dark text-white">
        <Image
          src="/images/site/hero.jpg"
          alt="Camps Bay beach below the Twelve Apostles mountains"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-14 pt-32">
          <p className="mb-4 inline-flex items-center rounded-full bg-brand-honey px-4 py-1.5 text-sm font-bold text-brand-dark shadow">
            Private tours from {formatRand(lowest)} (≈&nbsp;{formatUsd(lowest)}) pp
          </p>
          <h1 className="max-w-2xl text-4xl font-medium leading-tight sm:text-6xl">
            <SectionTag n="1.1" />Private day tours of the Western Cape, with a local guide.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">
            Cape Point, the Winelands, the Big Five and more, from our home in Muizenberg, Cape Town.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tours"
              className="rounded-full bg-brand-honey px-7 py-3.5 text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark"
            >
              See our tours
            </Link>
            <a
              href={waLink(GENERAL_ENQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white px-7 py-3.5 text-sm font-bold transition hover:bg-white hover:text-brand-dark"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="bg-brand-dark">
        <TagRow n="1.2" className="mx-auto max-w-6xl px-4 pt-6 -mb-6" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
          {REASONS.map(({ Icon, lead, title, body }) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-honey">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-lg font-medium text-white">
                  <span className="text-brand-honey">{lead}</span> {title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tours */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-medium text-brand-dark sm:text-4xl"><SectionTag n="1.3" />Our tours</h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-600">
            Full and half-day tours across the Western Cape. Prices are per person.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...tours].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).map((tour) => (
            <TourCard key={tour.slug} tour={tour} featured={tour.featured} number={`3.${tours.indexOf(tour) + 1}`} />
          ))}
        </div>
      </section>

      {/* Meet your hosts */}
      <section className="bg-brand-sand py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 md:grid-cols-[360px_1fr] md:gap-16">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl md:max-w-none">
            <Image
              src="/images/site/andre-alyson.jpg"
              alt="Andre and Alyson Steenkamp"
              fill
              sizes="(min-width: 768px) 360px, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-medium text-brand-dark sm:text-4xl"><SectionTag n="1.4" />Meet Andre &amp; Alyson</h2>
            <p className="mt-5 leading-relaxed text-neutral-700">
              Andre is your guide and driver. He loves sharing the history, the wildlife and the
              flowers of the Western Cape with people from all over the world. Alyson looks after
              bookings. We live in Muizenberg on the False Bay coast, close to many of the
              places we&apos;ll show you.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-block rounded-full border border-brand-dark px-7 py-3 text-sm font-bold text-brand-dark transition hover:bg-brand-dark hover:text-white"
            >
              About us
            </Link>
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section className="bg-white py-16 text-brand-dark">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center text-3xl font-medium sm:text-4xl"><SectionTag n="1.5" />How booking works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-brand-honey font-display text-lg font-semibold text-brand-dark">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-neutral-600">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Link
              href="/tours"
              className="inline-block rounded-full bg-brand-honey px-7 py-3.5 text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark"
            >
              Choose a tour
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
