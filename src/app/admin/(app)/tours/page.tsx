"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAdmin, useContent } from "@/components/admin/AdminContext";
import SaveBar, { Loading } from "@/components/admin/SaveBar";
import { RowButtons } from "@/components/admin/fields";
import type { Tour } from "@/data/types";

function slugFrom(name: string, taken: string[]) {
  const base =
    name
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "new-tour";
  let slug = base;
  for (let n = 2; taken.includes(slug); n++) slug = `${base}-${n}`;
  return slug;
}

function newTour(name: string, slug: string): Tour {
  return {
    slug,
    name,
    hidden: true,
    image: "",
    tag: "",
    tagline: "",
    highlights: [],
    intro: "",
    stops: [],
    options: [{ label: "Full Day", hours: "8 hours", fromZAR: null }],
    included: [
      "Private guide and driver: just your group, in an air-conditioned vehicle",
      "Pickup: free in the Cape Town city centre (CBD), small surcharge further out",
    ],
    notIncluded: [],
    bring: [],
    faqs: [],
    gallery: [],
    standardPricing: true,
  };
}

const lowest = (t: Tour) => {
  const p = t.options.map((o) => o.fromZAR).filter((x): x is number => typeof x === "number");
  return p.length ? `From R${Math.min(...p).toLocaleString("en-US")} pp` : "Price on request";
};

export default function ToursAdmin() {
  const router = useRouter();
  const { photoUrl } = useAdmin();
  const { data: tours, update, save, discard, saveState, loadError, dirty } = useContent<Tour[]>("tours");

  if (!tours) return <Loading error={loadError} />;

  const move = (i: number, dir: -1 | 1) =>
    update((list) => {
      const next = [...list];
      [next[i], next[i + dir]] = [next[i + dir], next[i]];
      return next;
    });

  const add = async () => {
    if (dirty) {
      alert("Save your changes on this page first, then add the tour.");
      return;
    }
    const name = prompt("What is the new tour called?")?.trim();
    if (!name) return;
    const slug = slugFrom(name, tours.map((t) => t.slug));
    const ok = await save(`Added a new tour: ${name}`, [...tours, newTour(name, slug)]);
    if (ok) router.push(`/admin/tours/${slug}`);
  };

  return (
    <div>
      <h1 className="text-3xl font-medium text-brand-dark">Tours</h1>
      <p className="mt-1 text-sm text-neutral-600">
        The order here is the order on the website. Hidden tours are kept, but nobody can see them.
      </p>

      <ul className="mt-6 space-y-3">
        {tours.map((t, i) => (
          <li key={t.slug} className={`flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 ${t.hidden ? "opacity-70" : ""}`}>
            <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-200">
              {t.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photoUrl(t.image)} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/tours/${t.slug}`} className="line-clamp-2 block font-semibold leading-snug text-brand-dark hover:text-brand-accent">
                {t.name}
              </Link>
              <p className="text-xs text-neutral-500">{lowest(t)}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {t.hidden ? (
                  <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-[11px] font-bold text-neutral-700">Hidden</span>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">On the website</span>
                )}
                {t.featured && <span className="rounded-full bg-brand-honey/40 px-2 py-0.5 text-[11px] font-bold text-brand-dark">Big card at the top</span>}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <RowButtons index={i} count={tours.length} onMove={(d) => move(i, d)} />
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-lg border border-black/10 px-2.5 py-1.5 text-xs font-bold text-brand-dark"
                  onClick={() => update((list) => list.map((x, j) => (j === i ? { ...x, hidden: !x.hidden } : x)))}
                >
                  {t.hidden ? "Show" : "Hide"}
                </button>
                <Link href={`/admin/tours/${t.slug}`} className="rounded-lg bg-brand-dark px-2.5 py-1.5 text-xs font-bold text-white">
                  Edit
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={add}
        className="mt-4 w-full rounded-2xl border-2 border-dashed border-brand-accent/50 py-4 text-sm font-bold text-brand-accent hover:bg-white"
      >
        + Add a new tour
      </button>
      <p className="mt-2 text-xs text-neutral-500">New tours start hidden, so you can fill them in before anyone sees them.</p>

      <SaveBar dirty={dirty} state={saveState} onDiscard={discard} onSave={() => save("Changed the order or visibility of the tours")} />
    </div>
  );
}
