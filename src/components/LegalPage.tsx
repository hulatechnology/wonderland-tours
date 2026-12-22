import type { ReactNode } from "react";
import { EMAIL, PEOPLE } from "@/lib/site";
import { waLink, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";

export type LegalSection = { heading: string; paras?: ReactNode[]; list?: ReactNode[] };

// Shared layout for the Privacy Policy and Terms pages.
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-medium text-brand-dark">{title}</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated {updated}</p>
      <p className="mt-6 text-lg leading-relaxed text-neutral-700">{intro}</p>

      <div className="mt-10 space-y-9">
        {sections.map((s, i) => (
          <section key={s.heading}>
            <h2 className="text-xl font-medium text-brand-dark">
              {i + 1}. {s.heading}
            </h2>
            {s.paras?.map((p, j) => (
              <p key={j} className="mt-3 leading-relaxed text-neutral-700">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-neutral-700 marker:text-brand-accent">
                {s.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section>
          <h2 className="text-xl font-medium text-brand-dark">{sections.length + 1}. Contact us</h2>
          <ul className="mt-3 space-y-2 leading-relaxed text-neutral-700">
            {PEOPLE.map((p) => (
              <li key={p.name}>
                {p.name}:{" "}
                <a href={`tel:${p.tel}`} className="font-medium text-brand-dark underline underline-offset-4">
                  {p.phone}
                </a>
              </li>
            ))}
            {EMAIL && (
              <li>
                Email:{" "}
                <a href={`mailto:${EMAIL}`} className="font-medium text-brand-dark underline underline-offset-4">
                  {EMAIL}
                </a>
              </li>
            )}
            <li>
              <a
                href={waLink(GENERAL_ENQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-dark underline underline-offset-4"
              >
                WhatsApp us
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
