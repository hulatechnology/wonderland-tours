import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionTag from "@/components/SectionTag";

export const metadata: Metadata = {
  title: "About Us | Cape Wonderland Tours",
  description: "Meet Andre and Alyson Steenkamp, who run private day tours from Muizenberg on the False Bay coast.",
  alternates: { canonical: "/about" },
};

const FACTS = [
  { label: "Based in", value: "Muizenberg, on the False Bay coast" },
  { label: "Group size", value: "Private tours for up to 4, bigger groups on request" },
  { label: "Vehicle", value: "Air-conditioned" },
  { label: "Tours", value: "Full and half-day tours, plus custom trips" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative flex h-[320px] items-end sm:h-[380px] overflow-hidden bg-brand-dark text-white">
        <Image src="/images/site/kalk-bay.jpg" alt="The False Bay coastline near Muizenberg" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
        <SectionTag n="2.1" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-28">
          <h1 className="text-4xl font-medium sm:text-5xl">About us</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-16 md:grid-cols-[1fr_300px]">
        <div className="space-y-5 text-lg leading-relaxed text-neutral-700">
          <SectionTag n="2.2" inline />
          <p>
            My name is Andre Steenkamp. I&apos;ve worked in tourism for a few years now, and I&apos;ve
            been lucky to learn from some very experienced people along the way.
          </p>
          <p>
            Being a tour guide is a calling I find very rewarding. I love meeting people from all
            over the world, telling them about our rich history and our beautiful plants and
            animals, and taking them on a Wonderland Tour around the Western Cape. My wife Alyson
            supports me and looks after bookings.
          </p>
          <p>
            We offer private tours for up to 4 people, and we&apos;re happy to arrange bigger groups.
            We live in Muizenberg on the False Bay coast, which is close to many of the best
            places in the Cape.
          </p>
          <p>
            I hope we can take a Wonderland Tour together and explore this Rainbow Nation. South
            Africa has so much to offer.
          </p>
          <p className="font-display text-xl text-brand-dark">Andre &amp; Alyson</p>
        </div>

        <aside className="space-y-6">
          <SectionTag n="2.3" inline className="!mb-0" />
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image src="/images/site/bee.jpg" alt="A bee on a yellow flower" fill sizes="300px" className="object-cover" />
          </div>
          <dl className="space-y-3 rounded-2xl bg-brand-sand p-5">
            {FACTS.map((f) => (
              <div key={f.label}>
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
