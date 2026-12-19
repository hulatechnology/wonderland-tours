import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionTag, { TagRow } from "@/components/SectionTag";
import { pages } from "@/lib/content";

const about = pages.about;

export const metadata: Metadata = {
  title: "About Us | Cape Wonderland Tours",
  description: "Meet Andre and Alyson Steenkamp, who run private day tours from Muizenberg on the False Bay coast.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <section className="relative flex h-[320px] items-end sm:h-[380px] overflow-hidden bg-brand-dark text-white">
        <Image src={about.heroPhoto} alt="The False Bay coastline near Muizenberg" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-28">
          <h1 className="text-4xl font-medium sm:text-5xl"><SectionTag n="2.1" />{about.heading}</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-16 md:grid-cols-[1fr_300px]">
        <div className="space-y-5 text-lg leading-relaxed text-neutral-700">
          <TagRow n="2.2" className="-mb-3" />
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="font-display text-xl text-brand-dark">{about.signoff}</p>
        </div>

        <aside className="space-y-6">
          <TagRow n="2.3" className="-mb-4" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src={about.photo} alt="Andre and Alyson Steenkamp" fill sizes="(min-width: 768px) 300px, 100vw" className="object-cover" />
          </div>
          <dl className="space-y-3 rounded-2xl bg-brand-sand p-5">
            {about.facts.map((f, i) => (
              <div key={i}>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">{f.label}</dt>
                <dd className="text-sm font-semibold text-brand-dark">{f.value}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/tours"
            className="block rounded-full bg-brand-honey px-6 py-3 text-center text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark"
          >
            See our tours
          </Link>
        </aside>
      </section>
    </div>
  );
}
