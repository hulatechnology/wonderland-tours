import type { TourStop } from "@/data/types";
import { StarIcon } from "@/components/Icons";
import SectionTag from "@/components/SectionTag";

// "Photo stop facing the Twelve Apostles (15 min)" -> ["Photo stop facing the Twelve Apostles", "15 min"]
function splitTime(detail?: string): [string | undefined, string | undefined] {
  if (!detail) return [undefined, undefined];
  const m = detail.match(/^(.*?)\s*\(([^()]*(?:min|hour|hours)[^()]*)\)$/);
  return m ? [m[1], m[2]] : [detail, undefined];
}

// Top-to-bottom timeline of the stops on a tour, joined by a line.
export default function TourFlow({ stops, tag }: { stops: TourStop[]; tag?: string }) {
  return (
    <div className="mt-10">
      {tag && <SectionTag n={tag} inline />}
      <h2 className="text-xl font-medium text-brand-dark">The flow of the day</h2>
      <ol className="mt-5">
        {stops.map((stop, i) => {
          const isLast = i === stops.length - 1;
          const [detail, time] = splitTime(stop.detail);
          return (
            <li key={stop.title} className="relative flex gap-4 pb-6 last:pb-0">
              {!isLast && (
                <span aria-hidden className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5 bg-brand-accent/30" />
              )}
              <span
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  stop.optional
                    ? "border-2 border-dashed border-brand-accent bg-white text-brand-accent"
                    : stop.highlight
                      ? "bg-brand-honey text-brand-dark ring-4 ring-brand-honey/25"
                      : "bg-brand-accent text-white"
                }`}
              >
                {stop.highlight && !stop.optional ? <StarIcon /> : i + 1}
              </span>
              <div
                className={`flex min-w-0 flex-1 items-start justify-between gap-3 ${
                  stop.highlight ? "-mt-1 rounded-xl bg-brand-sand px-3 py-2 ring-1 ring-brand-honey/40" : "pt-1"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-brand-dark">{stop.title}</span>
                    {stop.highlight && (
                      <span className="rounded-full bg-brand-honey px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-dark">
                        Highlight
                      </span>
                    )}
                    {stop.optional && (
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-neutral-600">
                        Optional
                      </span>
                    )}
                  </div>
                  {detail && <p className="mt-0.5 text-sm text-neutral-600">{detail}</p>}
                </div>
                {time && (
                  <span className="mt-0.5 shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-brand-dark ring-1 ring-black/10">
                    {time}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
