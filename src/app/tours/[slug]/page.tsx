import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { tours, getTourBySlug, fromPrice } from "@/data/tours";
import TourBooking from "@/components/TourBooking";
import TourFlow from "@/components/TourFlow";
import TourCard from "@/components/TourCard";
import GuestGallery from "@/components/GuestGallery";
import { formatRand, PRICING_RULES } from "@/lib/price";
import DiscountChips from "@/components/DiscountChips";
import MobileBookingBar from "@/components/MobileBookingBar";
import SectionTag from "@/components/SectionTag";
import { ClockIcon, CalendarIcon, PeopleIcon, TagIcon, AlertIcon } from "@/components/Icons";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tours/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return {};
  return {
    title: `${tour.name} | Cape Wonderland Tours`,
    description: tour.tagline,
    alternates: { canonical: `/tours/${tour.slug}` },
  };
}

function Check() {
  return (
    <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  );
}

function Cross() {
  return (
    <svg className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M5.3 5.3a1 1 0 0 1 1.4 0L10 8.6l3.3-3.3a1 1 0 1 1 1.4 1.4L11.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4L10 11.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L8.6 10 5.3 6.7a1 1 0 0 1 0-1.4Z" />
    </svg>
  );
}

// "Label: rest of line" -> bold label, like the Lyft "What's included" lists
function Labelled({ text }: { text: string }) {
  const i = text.indexOf(": ");
  if (i === -1) return <span>{text}</span>;
  return (
    <span>
      <span className="font-semibold text-brand-dark">{text.slice(0, i)}:</span> {text.slice(i + 2)}
    </span>
  );
}

export default async function TourDetailPage({ params }: PageProps<"/tours/[slug]">) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const price = fromPrice(tour);
  const firstOption = tour.options[0];
  const related = tours.filter((t) => t.slug !== tour.slug).slice(0, 3);
  // Prefer tours that aren't the next ones in the list, so pages don't all suggest the same three
  const index = tours.findIndex((t) => t.slug === tour.slug);
  const suggestions = [1, 2, 3].map((n) => tours[(index + n) % tours.length]).filter((t) => t.slug !== tour.slug);

  // Section numbers for client feedback: tour 3.1 is the first tour, its sections 3.1.1, 3.1.2, ...
  const n = (section: number) => `3.${index + 1}.${section}`;

  const facts = [
    { Icon: ClockIcon, label: "Duration", value: tour.options.map((o) => o.hours).filter((v, i, a) => a.indexOf(v) === i).join(" or ") },
    { Icon: CalendarIcon, label: "Start", value: firstOption.start ?? "Flexible" },
    { Icon: PeopleIcon, label: "Group", value: "Private, 2 to 4 people" },
    { Icon: TagIcon, label: "Price", value: price === null ? "On request" : `From ${formatRand(price)} pp` },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[380px] items-end sm:h-[440px] overflow-hidden bg-brand-dark text-white">
        <Image
          src={tour.image}
          alt={tour.name}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover"
          style={tour.imagePosition ? { objectPosition: tour.imagePosition } : undefined}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />
        <SectionTag n={n(1)} />
        <SectionTag n={`3.${index + 1}`} className="right-2 top-2 !text-sm" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-28">
          <Link href="/tours" className="text-sm text-white/80 hover:text-white">
            ← All tours
          </Link>
          <h1 className="mt-2 text-4xl font-medium sm:text-5xl">{tour.name}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/90">{tour.tagline}</p>
        </div>
      </section>

      {/* Facts bar */}
      <div className="relative border-b border-black/5 bg-brand-sand">
        <SectionTag n={n(2)} className="left-1 top-0.5" />
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-start gap-2.5">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">{label}</dt>
                <dd className="mt-0.5 text-sm font-semibold text-brand-dark">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        {tour.standardPricing && (
          <div className="mx-auto max-w-6xl px-4 pb-5">
            <DiscountChips />
          </div>
        )}
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0">
          <SectionTag n={n(3)} inline />
          <div className="flex flex-wrap gap-2">
            {tour.highlights.map((h) => (
              <span key={h} className="rounded-full bg-brand-sand px-3 py-1 text-xs font-semibold text-brand-dark ring-1 ring-brand-honey/40">
                {h}
              </span>
            ))}
          </div>

          <div className="mt-6">
            <SectionTag n={n(4)} inline />
            <p className="text-lg leading-relaxed text-neutral-700">{tour.intro}</p>
          </div>

          {tour.alerts && (
            <div className="mt-6 space-y-2">
              <SectionTag n={n(5)} inline className="!mb-0" />
              {tour.alerts.map((a) => (
                <div key={a} className="flex gap-3 rounded-xl border border-brand-honey bg-brand-honey/10 px-4 py-3 text-sm font-medium text-brand-dark">
                  <AlertIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
          )}

          <TourFlow stops={tour.stops} tag={n(6)} />

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <SectionTag n={n(7)} inline />
              <h2 className="text-xl font-medium text-brand-dark">What&apos;s included</h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                {tour.included.map((item) => (
                  <li key={item} className="flex gap-2"><Check /><Labelled text={item} /></li>
                ))}
              </ul>
            </div>
            <div>
              <SectionTag n={n(8)} inline />
              <h2 className="text-xl font-medium text-brand-dark">Not included</h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                {tour.notIncluded.map((item) => (
                  <li key={item} className="flex gap-2"><Cross /><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>

          {tour.extras && (
            <div className="mt-8">
              <SectionTag n={n(9)} inline />
              <h2 className="text-xl font-medium text-brand-dark">Optional extras (additional charges)</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-neutral-600">
                {tour.extras.map((e) => (
                  <li key={e} className="flex gap-2"><span className="text-brand-accent">+</span><span>{e}</span></li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <SectionTag n={n(10)} inline />
            <h2 className="text-xl font-medium text-brand-dark">What to bring</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-neutral-600">
              {tour.bring.map((b) => (
                <li key={b} className="flex gap-2"><span className="text-brand-accent">•</span><span>{b}</span></li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl bg-brand-sand p-5">
            <SectionTag n={n(11)} inline />
            <h2 className="text-xl font-medium text-brand-dark">Prices</h2>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {tour.options.map((o) => (
                  <tr key={o.label} className="border-b border-black/5 last:border-0">
                    <td className="py-2 pr-3 text-brand-dark">
                      <span className="font-semibold">{o.label}</span>
                      <span className="text-neutral-500"> · {o.hours}</span>
                      {o.priceNote && <span className="block text-xs text-neutral-500">{o.priceNote}</span>}
                    </td>
                    <td className="py-2 text-right font-bold text-brand-accent">
                      {o.fromZAR === null ? "On request" : `From ${formatRand(o.fromZAR)} pp`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {tour.standardPricing ? (
              <ul className="mt-3 space-y-1 text-xs text-neutral-600">
                {PRICING_RULES.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-neutral-600">
                Send us your dates and group size and we&apos;ll come back with a quote.
              </p>
            )}
          </div>

          {tour.gallery.length > 1 && (
            <div className="mt-10">
              <SectionTag n={n(12)} inline />
              <h2 className="mb-4 text-xl font-medium text-brand-dark">Photos</h2>
              <GuestGallery photos={tour.gallery} gridClassName="grid grid-cols-2 gap-3 sm:grid-cols-3" />
            </div>
          )}

          <div className="mt-10">
            <SectionTag n={n(13)} inline />
            <h2 className="text-xl font-medium text-brand-dark">Questions</h2>
            <div className="mt-3 divide-y divide-black/10 border-y border-black/10">
              {tour.faqs.map((f) => (
                <details key={f.q} className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-dark">
                    {f.q}
                    <span className="text-brand-accent transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          {tour.notes && (
            <ul className="mt-6 space-y-1 text-xs text-neutral-500">
              <li><SectionTag n={n(14)} inline className="!mb-1" /></li>
              {tour.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}
        </div>

        <aside id="book" className="scroll-mt-20 lg:sticky lg:top-24 lg:h-fit lg:self-start">
          <SectionTag n={n(15)} inline />
          <TourBooking tour={tour} />
        </aside>
      </div>

      <MobileBookingBar price={price} />

      <section className="relative bg-brand-sand py-14">
        <SectionTag n={n(16)} />
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-medium text-brand-dark">You might also like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(suggestions.length ? suggestions : related).map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
