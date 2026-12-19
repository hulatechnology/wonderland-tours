import Link from "next/link";

const CARDS = [
  { href: "/admin/tours", title: "Tours", body: "Text, prices, photos. Add a tour, hide one, change the order." },
  { href: "/admin/stay", title: "Stay", body: "Red Stone Studio: price per night, minimum stay, text and photos." },
  { href: "/admin/pages", title: "Page text", body: "The words and photos on the Home, Tours, About and Contact pages." },
  { href: "/admin/settings", title: "Contact & prices", body: "WhatsApp number, email, phone numbers, the dollar exchange rate and the discount rules." },
  { href: "/admin/history", title: "History & undo", body: "Every save so far. Go back to an earlier version if something went wrong." },
];

export default function AdminHome() {
  return (
    <div>
      <h1 className="text-3xl font-medium text-brand-dark">What would you like to change?</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {CARDS.map((c) => (
          <Link key={c.href} href={c.href} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:ring-brand-honey">
            <h2 className="text-xl font-medium text-brand-dark">{c.title}</h2>
            <p className="mt-1 text-sm text-neutral-600">{c.body}</p>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-neutral-500">
        After you save, the website takes about 2 minutes to show your changes.
      </p>
    </div>
  );
}
