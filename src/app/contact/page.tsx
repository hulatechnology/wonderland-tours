import type { Metadata } from "next";
import { EMAIL, PEOPLE } from "@/lib/site";
import { GENERAL_ENQUIRY_MESSAGE, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/TourBooking";
import SectionTag from "@/components/SectionTag";

export const metadata: Metadata = {
  title: "Contact | Cape Wonderland Tours",
  description: "Book a tour or ask a question on WhatsApp or by phone.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <SectionTag n="4.1" inline />
      <h1 className="text-4xl font-medium text-brand-dark">Contact us</h1>
      <p className="mt-3 max-w-2xl text-neutral-600">
        The quickest way to book is WhatsApp. Tell us the tour, your date and your group size, and
        we&apos;ll confirm. Booking ahead is a good idea, especially in summer.
      </p>

      <div className="mt-8">
        <SectionTag n="4.2" inline />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {PEOPLE.map((p) => (
          <div key={p.name} className="rounded-2xl border border-black/10 p-6">
            <h2 className="text-2xl font-medium text-brand-dark">{p.name}</h2>
            <p className="text-sm text-neutral-500">{p.role}</p>
            <p className="mt-3 text-lg font-semibold text-brand-dark">{p.phone}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={waLink(GENERAL_ENQUIRY_MESSAGE, p.tel.replace("+", ""))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1DA851]"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
              <a
                href={`tel:${p.tel}`}
                className="rounded-full border border-brand-dark px-5 py-2.5 text-sm font-bold text-brand-dark transition hover:bg-brand-dark hover:text-white"
              >
                Call
              </a>
            </div>
          </div>
        ))}
      </div>

      {EMAIL && (
        <p className="mt-6 text-neutral-700">
          Email: <a href={`mailto:${EMAIL}`} className="font-semibold text-brand-accent underline">{EMAIL}</a>
        </p>
      )}

      <div className="mt-10">
        <SectionTag n="4.3" inline />
        <h2 className="text-2xl font-medium text-brand-dark">Where we are</h2>
        <p className="mt-1 text-sm text-neutral-600">
          We&apos;re based in Muizenberg. Pickup is free in the Cape Town city centre (CBD).
        </p>
        <div className="mt-4 aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-black/10">
          <iframe
            title="Map of Muizenberg, Cape Town"
            src="https://www.google.com/maps?q=Muizenberg,+Cape+Town&z=12&output=embed"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
