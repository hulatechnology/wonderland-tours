import type { Metadata } from "next";
import Link from "next/link";
import { Placeholder, TagRow } from "@/components/SectionTag";
import { waLink } from "@/lib/whatsapp";

// Guest accommodation. Every numbered empty space (6.x) is waiting on details or photos from Andre and Alyson.

export const metadata: Metadata = {
  title: "Stay With Us | Cape Wonderland Tours",
  description: "Guest accommodation with Andre and Alyson Steenkamp in Muizenberg, Cape Town.",
  alternates: { canonical: "/stay" },
};

const STAY_MESSAGE = "Hi Cape Wonderland Tours! I'd like to ask about staying in your guest accommodation.";

export default function StayPage() {
  return (
    <div>
      <section className="relative flex h-[320px] items-end overflow-hidden bg-brand-dark text-white sm:h-[380px]">
        <div className="absolute inset-0 flex items-center justify-center border-4 border-dashed border-rose-300/70 text-sm font-medium text-white/70">
          Main photo of the accommodation to come
        </div>
        <div className="absolute right-3 top-3">
          <TagRow n="6.1" open />
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-28">
          <h1 className="text-4xl font-medium sm:text-5xl">Stay with us</h1>
          <p className="mt-3 max-w-xl text-lg text-white/85">Guest accommodation in Muizenberg, Cape Town.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <Placeholder n="6.2" label="Description of the accommodation" className="min-h-40" />

          <div>
            <h2 className="mb-4 text-xl font-medium text-brand-dark">Photos</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {Array.from({ length: 6 }, (_, i) => (
                <Placeholder key={i} n={`6.3.${i + 1}`} label="Photo to come" className="aspect-[4/3]" />
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-medium text-brand-dark">Rooms and facilities</h2>
            <Placeholder n="6.4" label="Rooms, beds, how many guests it sleeps, and facilities (parking, Wi-Fi, kitchen, breakfast...)" className="min-h-28" />
          </div>
        </div>

        <aside className="space-y-6">
          <div>
            <h2 className="mb-3 text-xl font-medium text-brand-dark">Prices</h2>
            <Placeholder n="6.5" label="Price per night, and any minimum stay" className="min-h-24" />
          </div>
          <div>
            <h2 className="mb-3 text-xl font-medium text-brand-dark">Where it is</h2>
            <Placeholder n="6.6" label="Location and what's nearby" className="min-h-24" />
          </div>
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
        </aside>
      </section>
    </div>
  );
}
