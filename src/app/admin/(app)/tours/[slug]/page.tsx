"use client";

import Link from "next/link";
import { use } from "react";
import { useContent } from "@/components/admin/AdminContext";
import SaveBar, { Loading } from "@/components/admin/SaveBar";
import { CardList, LongText, NumberField, PhotoField, PhotoGrid, Section, Text, TextList, Toggle } from "@/components/admin/fields";
import type { Faq, Tour, TourOption, TourStop } from "@/data/types";

const JUMP = [
  ["basics", "Basics"],
  ["photos", "Photos"],
  ["prices", "Prices"],
  ["about", "Description"],
  ["day", "Flow of the day"],
  ["lists", "Included"],
  ["questions", "Questions"],
];

const DOLLAR_TIP = "To show a dollar amount that follows the exchange rate, type {usd:100} for R100.";

export default function TourEditor({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { data: tours, update, save, discard, saveState, loadError, dirty } = useContent<Tour[]>("tours");

  if (!tours) return <Loading error={loadError} />;
  const index = tours.findIndex((t) => t.slug === slug);
  if (index === -1) return <Loading error="This tour wasn't found. It may have been renamed. Go back to the list of tours." />;
  const tour = tours[index];

  const set = (patch: Partial<Tour>) => update((list) => list.map((t, i) => (i === index ? { ...t, ...patch } : t)));

  return (
    <div className="space-y-5">
      <div>
        <Link href="/admin/tours" className="text-sm font-semibold text-brand-accent">← All tours</Link>
        <h1 className="mt-1 text-3xl font-medium text-brand-dark">{tour.name || "New tour"}</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Web address: /tours/{tour.slug}
          {!tour.hidden && (
            <>
              {" · "}
              <a href={`/tours/${tour.slug}`} target="_blank" className="font-semibold text-brand-accent">View on the website ↗</a>
            </>
          )}
        </p>
        <nav className="mt-3 flex flex-wrap gap-2">
          {JUMP.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-dark ring-1 ring-black/10">{label}</a>
          ))}
        </nav>
      </div>

      <Section id="basics" title="Basics">
        <Text label="Tour name" value={tour.name} onChange={(name) => set({ name })} />
        <Text label="Label on the photo" help={`Short, like "Penguins + Cape Point"`} value={tour.tag} onChange={(tag) => set({ tag })} />
        <LongText label="One-line description" help="Shown on the tour card and under the name." value={tour.tagline} onChange={(tagline) => set({ tagline })} rows={2} />
        <Toggle label="Show on the website" help="Untick to hide this tour without deleting it." checked={!tour.hidden} onChange={(v) => set({ hidden: !v })} />
        <Toggle label="Show as the big card at the top of the tours" checked={!!tour.featured} onChange={(featured) => set({ featured })} />
      </Section>

      <Section id="photos" title="Photos" intro="We agreed on at least 6 photos per tour. Photos are made smaller automatically when you add them.">
        <PhotoField
          label="Cover photo"
          help="The big photo at the top of the tour page and on the tour card."
          src={tour.image}
          nameHint={tour.slug}
          allowEmpty
          onChange={(image) => set({ image, imagePosition: undefined })}
        />
        <PhotoGrid
          label={`Photo gallery (${tour.gallery.length})`}
          help="Type a caption under each photo: the place it shows."
          photos={tour.gallery}
          nameHint={tour.slug}
          cover={tour.image}
          onCover={(p) => set({ image: p.src, imagePosition: p.position })}
          onChange={(gallery) => set({ gallery })}
        />
      </Section>

      <Section id="prices" title="Prices and options" intro='Most tours have one option ("Full Day"). Add another for a half day or a different route.'>
        <CardList<TourOption>
          label="Options"
          items={tour.options}
          onChange={(options) => set({ options })}
          blank={() => ({ label: "", hours: "", fromZAR: null })}
          addLabel="Add an option"
          title={(o, i) => o.label || `Option ${i + 1}`}
          render={(o, up) => (
            <>
              <Text label="Name" help='Like "Full Day" or "Half Day"' value={o.label} onChange={(label) => up({ label })} />
              <Text label="How long" help='Like "8 to 9 hours"' value={o.hours} onChange={(hours) => up({ hours })} />
              <Text label="Start time" help='Like "Starts 8:30 am, flexible"' value={o.start ?? ""} onChange={(start) => up({ start })} />
              <Toggle
                label="Price on request"
                help="No price shown. Guests ask on WhatsApp."
                checked={o.fromZAR === null}
                onChange={(onRequest) => up({ fromZAR: onRequest ? null : 0 })}
              />
              {o.fromZAR !== null && (
                <NumberField label="Price per person, in rand" help="Shown as “From R… pp”. The dollar price is worked out for you." prefix="R" value={o.fromZAR} onChange={(v) => up({ fromZAR: v ?? 0 })} />
              )}
              <NumberField label="Family of 4 price (optional)" help="Leave empty if there isn't one." prefix="R" value={o.familyPrice ?? null} onChange={(v) => up({ familyPrice: v ?? undefined })} />
              <Text label="Price note (optional)" help='Small text under the price, like "Transport only"' value={o.priceNote ?? ""} onChange={(priceNote) => up({ priceNote })} />
              <TextList label="What awaits (optional)" help="Shown when a guest picks this option." items={o.whatAwaits ?? []} onChange={(whatAwaits) => up({ whatAwaits })} />
            </>
          )}
        />
        <Toggle
          label="Show the usual price rules and discount chips"
          help="Minimum 2 people, kids half price, 20% off 3+ adults... Change the rules themselves under Contact & prices."
          checked={!!tour.standardPricing}
          onChange={(standardPricing) => set({ standardPricing })}
        />
      </Section>

      <Section id="about" title="Description">
        <TextList label="Highlights" help="Short points shown as chips, like “Cape Point funicular”." items={tour.highlights} onChange={(highlights) => set({ highlights })} addLabel="Add a highlight" />
        <LongText label="About the tour" value={tour.intro} onChange={(intro) => set({ intro })} rows={5} />
        <TextList label="Important warnings (optional)" help={`Shown in a gold box near the top. ${DOLLAR_TIP}`} items={tour.alerts ?? []} onChange={(alerts) => set({ alerts })} addLabel="Add a warning" long />
      </Section>

      <Section id="day" title="Flow of the day" intro="The stops, in order.">
        <CardList<TourStop>
          label="Stops"
          items={tour.stops}
          onChange={(stops) => set({ stops })}
          blank={() => ({ title: "", detail: "" })}
          addLabel="Add a stop"
          title={(s, i) => s.title || `Stop ${i + 1}`}
          render={(s, up) => (
            <>
              <Text label="Stop" value={s.title} onChange={(title) => up({ title })} />
              <LongText label="Details" help="What happens there and for how long, like “(30 min)”" value={s.detail ?? ""} onChange={(detail) => up({ detail })} rows={2} />
              <Toggle label="Star stop" help="Marked in gold." checked={!!s.highlight} onChange={(highlight) => up({ highlight: highlight || undefined })} />
              <Toggle label="Optional, or the guest's choice" checked={!!s.optional} onChange={(optional) => up({ optional: optional || undefined })} />
            </>
          )}
        />
      </Section>

      <Section id="lists" title="Included, extras and what to bring">
        <TextList label="What's included" help="Put a label before a colon to make it bold, like “Pickup: free in the CBD”." items={tour.included} onChange={(included) => set({ included })} long />
        <TextList label="Not included" items={tour.notIncluded} onChange={(notIncluded) => set({ notIncluded })} long />
        <TextList label="Optional extras, at extra cost (optional)" help={DOLLAR_TIP} items={tour.extras ?? []} onChange={(extras) => set({ extras })} long />
        <TextList label="What to bring" items={tour.bring} onChange={(bring) => set({ bring })} long />
      </Section>

      <Section id="questions" title="Questions and small print">
        <CardList<Faq>
          label="Questions"
          items={tour.faqs}
          onChange={(faqs) => set({ faqs })}
          blank={() => ({ q: "", a: "" })}
          addLabel="Add a question"
          title={(f, i) => f.q || `Question ${i + 1}`}
          render={(f, up) => (
            <>
              <Text label="Question" value={f.q} onChange={(q) => up({ q })} />
              <LongText label="Answer" value={f.a} onChange={(a) => up({ a })} rows={2} />
            </>
          )}
        />
        <TextList label="Small print (optional)" help="Shown in small grey text at the end." items={tour.notes ?? []} onChange={(notes) => set({ notes })} long />
      </Section>

      <SaveBar dirty={dirty} state={saveState} onDiscard={discard} onSave={() => save(`Changed the ${tour.name}`)} />
    </div>
  );
}
