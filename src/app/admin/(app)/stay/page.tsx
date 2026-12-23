"use client";

import { useContent } from "@/components/admin/AdminContext";
import SaveBar, { Loading } from "@/components/admin/SaveBar";
import { CardList, LongText, NumberField, PhotoField, PhotoGrid, Section, Text, TextList } from "@/components/admin/fields";
import type { Stay } from "@/data/types";

export default function StayAdmin() {
  const { data: stay, update, save, discard, saveState, loadError, dirty } = useContent<Stay>("stay");
  if (!stay) return <Loading error={loadError} />;
  const set = (patch: Partial<Stay>) => update((s) => ({ ...s, ...patch }));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-medium text-brand-dark">Stay</h1>
        <p className="mt-1 text-sm text-neutral-600">
          The accommodation page. <a href="/stay" target="_blank" className="font-semibold text-brand-accent">View it ↗</a>
        </p>
      </div>

      <Section title="Price">
        <NumberField label="Price per night, in rand" help="The dollar price is worked out for you." prefix="R" value={stay.nightlyZAR} onChange={(v) => set({ nightlyZAR: v ?? 0 })} />
        <NumberField label="Minimum stay, in nights" value={stay.minNights} onChange={(v) => set({ minNights: v ?? 0 })} />
      </Section>

      <Section title="Check-in and check-out">
        <Text label="Check-in from" help='For example "3pm". Leave empty to hide it.' placeholder="3pm" value={stay.checkIn} onChange={(checkIn) => set({ checkIn })} />
        <Text label="Check-out by" help='For example "12pm". Leave empty to hide it.' placeholder="12pm" value={stay.checkOut} onChange={(checkOut) => set({ checkOut })} />
      </Section>

      <Section title="Top of the page">
        <Text label="Name of the place" value={stay.name} onChange={(name) => set({ name })} />
        <LongText label="One-line description" value={stay.subtitle} onChange={(subtitle) => set({ subtitle })} rows={2} />
        <PhotoField label="Main photo" src={stay.heroPhoto} nameHint="stay" onChange={(heroPhoto) => set({ heroPhoto })} />
      </Section>

      <Section title="About the space">
        <TextList label="Paragraphs" items={stay.aboutParagraphs} onChange={(aboutParagraphs) => set({ aboutParagraphs })} addLabel="Add a paragraph" long />
      </Section>

      <Section title="Photos">
        <PhotoGrid
          label={`Photo gallery (${stay.photos.length})`}
          help="Type a caption under each photo: the room it shows."
          photos={stay.photos}
          nameHint="stay"
          cover={stay.heroPhoto}
          onCover={(p) => set({ heroPhoto: p.src })}
          onChange={(photos) => set({ photos })}
        />
      </Section>

      <Section title="What the studio includes">
        <CardList
          label="Rooms"
          items={stay.rooms}
          onChange={(rooms) => set({ rooms })}
          blank={() => ({ name: "", detail: "" })}
          addLabel="Add a room"
          title={(r, i) => r.name || `Room ${i + 1}`}
          render={(r, up) => (
            <>
              <Text label="Room" value={r.name} onChange={(name) => up({ name })} />
              <LongText label="What's in it" value={r.detail} onChange={(detail) => up({ detail })} rows={2} />
            </>
          )}
        />
      </Section>

      <Section title="Location and what's nearby">
        <Text label="Line above the list" value={stay.nearbyText} onChange={(nearbyText) => set({ nearbyText })} />
        <TextList label="Nearby places" items={stay.nearby} onChange={(nearby) => set({ nearby })} addLabel="Add a place" />
        <LongText label="Line below the list" value={stay.nearbyMore} onChange={(nearbyMore) => set({ nearbyMore })} rows={2} />
      </Section>

      <SaveBar dirty={dirty} state={saveState} onDiscard={discard} onSave={() => save("Changed the Stay page")} />
    </div>
  );
}
