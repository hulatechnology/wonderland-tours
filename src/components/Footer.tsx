import Link from "next/link";
import Logo from "@/components/Logo";
import SectionTag, { TagRow } from "@/components/SectionTag";
import { tours } from "@/data/tours";
import { pages } from "@/lib/content";
import { EMAIL, GOOGLE_PROFILE_URL, PEOPLE } from "@/lib/site";
import { waLink, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-neutral-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <TagRow n="5.2" />
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            {pages.footer.text}
          </p>
        </div>
        <div className="md:col-span-2">
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Tours</h4>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {tours.map((t) => (
              <li key={t.slug}>
                <Link href={`/tours/${t.slug}`} className="hover:text-brand-honey">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Contact</h4>
          <ul className="space-y-2 text-sm">
            {PEOPLE.map((p) => (
              <li key={p.name}>
                <a href={`tel:${p.tel}`} className="hover:text-brand-honey">
                  {p.name.split(" ")[0]}: {p.phone}
                </a>
              </li>
            ))}
            {EMAIL && (
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-brand-honey">{EMAIL}</a>
              </li>
            )}
            <li>
              <a href={waLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className="hover:text-brand-honey">
                WhatsApp us
              </a>
            </li>
            {GOOGLE_PROFILE_URL && (
              <li>
                <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-honey">
                  Find us on Google
                </a>
              </li>
            )}
            <li><Link href="/stay" className="hover:text-brand-honey">Stay with us</Link></li>
            <li><Link href="/about" className="hover:text-brand-honey">About us</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Cape Wonderland Tours
        <span className="mx-2">·</span>
        <Link href="/privacy" className="hover:text-brand-honey">Privacy Policy</Link>
        <span className="mx-2">·</span>
        <Link href="/terms" className="hover:text-brand-honey">Terms and Conditions</Link>
      </div>
    </footer>
  );
}
