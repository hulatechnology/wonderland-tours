// Section numbers for the client's feedback round (1.1 = home hero, 3.1.6 = Peninsula flow of the day, ...).
// Set to false to hide every number on the site once feedback is done.
export const SHOW_SECTION_NUMBERS = true;

const base =
  "pointer-events-none z-50 rounded-md bg-rose-600 px-2 py-1 font-mono text-sm font-bold leading-none tracking-tight text-white shadow ring-1 ring-white/70 not-italic";

// inline: inside a heading, just before its text (the default).
// above:  on its own line just above a section that has no heading.
// corner: pinned to a corner of the nearest positioned parent (give the parent `relative`).
export default function SectionTag({
  n,
  mode = "inline",
  className = "",
}: {
  n: string;
  mode?: "inline" | "above" | "corner";
  className?: string;
}) {
  if (!SHOW_SECTION_NUMBERS) return null;
  const place =
    mode === "corner"
      ? "absolute"
      : mode === "above"
        ? "mb-2 inline-block"
        : "mr-2.5 inline-block -translate-y-[0.15em] align-middle";
  return <span className={`${base} ${place} ${className}`}>{n}</span>;
}

// Block wrapper for "above" tags, so the tag sits on its own line.
export function TagRow({ n, className = "" }: { n: string; className?: string }) {
  if (!SHOW_SECTION_NUMBERS) return null;
  return (
    <div className={className}>
      <SectionTag n={n} mode="above" />
    </div>
  );
}
