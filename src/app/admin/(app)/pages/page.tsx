"use client";

import { useContent } from "@/components/admin/AdminContext";
import SaveBar, { Loading } from "@/components/admin/SaveBar";
import { CardList, LongText, PhotoField, Section, Text, TextList } from "@/components/admin/fields";
import type { Pages, TextCard } from "@/data/types";

const JUMP = [
  ["home", "Home"],
  ["tours", "Tours"],
  ["about", "About"],
  ["contact", "Contact"],
  ["footer", "Bottom of every page"],
];

export default function PagesAdmin() {
  const { data: pages, update, save, discard, saveState, loadError, dirty } = useContent<Pages>("pages");
  if (!pages) return <Loading error={loadError} />;

  function setPage<K extends keyof Pages>(page: K, patch: Partial<Pages[K]>) {
    update((p) => ({ ...p, [page]: { ...p[page], ...patch } }));
  }
  const home = pages.home;
  const about = pages.about;
  const contact = pages.contact;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-medium text-brand-dark">Page text</h1>
        <p className="mt-1 text-sm text-neutral-600">Tour and Stay text is under Tours and Stay.</p>
        <nav className="mt-3 flex flex-wrap gap-2">
          {JUMP.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-dark ring-1 ring-black/10">{label}</a>
          ))}
        </nav>
      </div>

      <Section id="home" title="Home page">
        <PhotoField label="Big photo at the top" src={home.heroPhoto} nameHint="home" onChange={(heroPhoto) => setPage("home", { heroPhoto })} />
        <LongText label="Main heading" value={home.heroTitle} onChange={(heroTitle) => setPage("home", { heroTitle })} rows={2} />
        <LongText label="Text under the heading" value={home.heroText} onChange={(heroText) => setPage("home", { heroText })} rows={2} />
        <CardList<TextCard>
          label="Reasons to book (the dark strip)"
          help="The first words are shown in gold."
          items={home.reasons}
          onChange={(reasons) => setPage("home", { reasons })}
          blank={() => ({ lead: "", title: "", body: "" })}
          addLabel="Add a reason"
          title={(r, i) => `${r.lead ?? ""} ${r.title}`.trim() || `Reason ${i + 1}`}
          render={(r, up) => (
            <>
              <Text label="Gold words" value={r.lead ?? ""} onChange={(lead) => up({ lead })} />
              <Text label="Rest of the heading" value={r.title} onChange={(title) => up({ title })} />
              <LongText label="Text" value={r.body} onChange={(body) => up({ body })} rows={2} />
            </>
          )}
        />
        <Text label="Tours heading" value={home.toursHeading} onChange={(toursHeading) => setPage("home", { toursHeading })} />
        <LongText label="Text under the tours heading" value={home.toursText} onChange={(toursText) => setPage("home", { toursText })} rows={2} />
        <PhotoField label="“Meet Andre & Alyson” photo" src={home.hostsPhoto} nameHint="home" onChange={(hostsPhoto) => setPage("home", { hostsPhoto })} />
        <Text label="“Meet Andre & Alyson” heading" value={home.hostsHeading} onChange={(hostsHeading) => setPage("home", { hostsHeading })} />
        <LongText label="“Meet Andre & Alyson” text" value={home.hostsText} onChange={(hostsText) => setPage("home", { hostsText })} rows={4} />
        <Text label="Booking steps heading" value={home.stepsHeading} onChange={(stepsHeading) => setPage("home", { stepsHeading })} />
        <CardList<TextCard>
          label="Booking steps"
          items={home.steps}
          onChange={(steps) => setPage("home", { steps })}
          blank={() => ({ title: "", body: "" })}
          addLabel="Add a step"
          title={(s, i) => `${i + 1}. ${s.title}`}
          render={(s, up) => (
            <>
              <Text label="Step" value={s.title} onChange={(title) => up({ title })} />
              <LongText label="Text" value={s.body} onChange={(body) => up({ body })} rows={2} />
            </>
          )}
        />
      </Section>

      <Section id="tours" title="Tours page">
        <Text label="Heading" value={pages.tours.heading} onChange={(heading) => setPage("tours", { heading })} />
        <LongText label="Text under the heading" value={pages.tours.text} onChange={(text) => setPage("tours", { text })} rows={3} />
      </Section>

      <Section id="about" title="About page">
        <PhotoField label="Photo at the top" src={about.heroPhoto} nameHint="about" onChange={(heroPhoto) => setPage("about", { heroPhoto })} />
        <Text label="Heading" value={about.heading} onChange={(heading) => setPage("about", { heading })} />
        <TextList label="Paragraphs" items={about.paragraphs} onChange={(paragraphs) => setPage("about", { paragraphs })} addLabel="Add a paragraph" long />
        <Text label="Signed by" value={about.signoff} onChange={(signoff) => setPage("about", { signoff })} />
        <PhotoField label="Photo beside the text" src={about.photo} nameHint="about" onChange={(photo) => setPage("about", { photo })} />
        <CardList
          label="Quick facts"
          items={about.facts}
          onChange={(facts) => setPage("about", { facts })}
          blank={() => ({ label: "", value: "" })}
          addLabel="Add a fact"
          title={(f, i) => f.label || `Fact ${i + 1}`}
          render={(f, up) => (
            <>
              <Text label="Label" help='Like "Based in"' value={f.label} onChange={(label) => up({ label })} />
              <Text label="Fact" value={f.value} onChange={(value) => up({ value })} />
            </>
          )}
        />
      </Section>

      <Section id="contact" title="Contact page" intro="The names and phone numbers are under Contact & prices.">
        <Text label="Heading" value={contact.heading} onChange={(heading) => setPage("contact", { heading })} />
        <LongText label="Text under the heading" value={contact.text} onChange={(text) => setPage("contact", { text })} rows={3} />
        <Text label="Map heading" value={contact.mapHeading} onChange={(mapHeading) => setPage("contact", { mapHeading })} />
        <LongText label="Text under the map heading" value={contact.mapText} onChange={(mapText) => setPage("contact", { mapText })} rows={2} />
      </Section>

      <Section id="footer" title="Bottom of every page">
        <LongText label="Short description beside the logo" value={pages.footer.text} onChange={(text) => setPage("footer", { text })} rows={2} />
      </Section>

      <SaveBar dirty={dirty} state={saveState} onDiscard={discard} onSave={() => save("Changed the page text")} />
    </div>
  );
}
