"use client";

import { useContent } from "@/components/admin/AdminContext";
import SaveBar, { Loading } from "@/components/admin/SaveBar";
import { CardList, LongText, NumberField, Section, Text, TextList } from "@/components/admin/fields";
import type { Person, Settings } from "@/data/types";

export default function SettingsAdmin() {
  const { data: s, update, save, discard, saveState, loadError, dirty } = useContent<Settings>("settings");
  if (!s) return <Loading error={loadError} />;
  const set = (patch: Partial<Settings>) => update((x) => ({ ...x, ...patch }));
  const example = s.zarPerUsd > 0 ? Math.round(2200 / s.zarPerUsd) : null;

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-medium text-brand-dark">Contact & prices</h1>

      <Section title="Bookings">
        <Text
          label="WhatsApp number for bookings"
          help="Every “Book on WhatsApp” button sends to this number. Type it with the country code, like +27 68 956 5342."
          value={s.whatsappNumber}
          onChange={(whatsappNumber) => set({ whatsappNumber })}
        />
        <Text label="Email address" help="Leave empty to show no email on the website." value={s.email} onChange={(email) => set({ email })} />
        <CardList<Person>
          label="People on the Contact page"
          help="Each person gets their own WhatsApp and Call buttons."
          items={s.people}
          onChange={(people) => set({ people })}
          blank={() => ({ name: "", role: "", phone: "" })}
          addLabel="Add a person"
          title={(p, i) => p.name || `Person ${i + 1}`}
          render={(p, up) => (
            <>
              <Text label="Name" value={p.name} onChange={(name) => up({ name })} />
              <Text label="What they do" help='Like "Bookings"' value={p.role} onChange={(role) => up({ role })} />
              <Text label="Phone number" help="With the country code, like +27 83 720 4717" value={p.phone} onChange={(phone) => up({ phone })} />
            </>
          )}
        />
      </Section>

      <Section title="Dollar prices">
        <NumberField
          label="Exchange rate: rand to one US dollar"
          help="Every dollar price on the website is worked out from this. Search “USD to ZAR” for today's rate."
          value={s.zarPerUsd}
          step={0.1}
          onChange={(v) => set({ zarPerUsd: v ?? 0 })}
        />
        {example !== null && Number.isFinite(example) && (
          <p className="text-sm text-neutral-600">With this rate, R2,200 shows as about US${example.toLocaleString("en-US")}.</p>
        )}
        <LongText label="Note about dollar prices" value={s.usdNote} onChange={(usdNote) => set({ usdNote })} rows={2} />
      </Section>

      <Section title="Price rules and discounts" intro="Shown on tours that have “Show the usual price rules” ticked.">
        <TextList label="Price rules" help="Shown under the prices on each tour page." items={s.pricingRules} onChange={(pricingRules) => set({ pricingRules })} addLabel="Add a rule" long />
        <TextList label="Green discount chips" help="Short versions of the rules, shown as green badges." items={s.discountChips} onChange={(discountChips) => set({ discountChips })} addLabel="Add a chip" />
      </Section>

      <SaveBar dirty={dirty} state={saveState} onDiscard={discard} onSave={() => save("Changed contact details or prices")} />
    </div>
  );
}
