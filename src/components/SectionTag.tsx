// Section numbers for the client's feedback (1.1 = home hero, 3.1.6 = Peninsula flow of the day, ...).
// Only tags marked `open` (still waiting on the client) are shown. Set SHOW_ALL_SECTION_NUMBERS to true
// to show every number again for a new feedback round.
export const SHOW_ALL_SECTION_NUMBERS = false;
// Master switch for the red "still waiting on the client" tags and "Photo to come" boxes.
// Off now that the site is guest-facing: nothing red shows, even if a photo goes missing later.
export const SHOW_OPEN_TAGS = false;

const base =
  "pointer-events-none z-50 rounded-md bg-rose-600 px-2 py-1 font-mono text-sm font-bold leading-none tracking-tight text-white shadow ring-1 ring-white/70 not-italic";

// inline: inside a heading, just before its text (the default).
// above:  on its own line just above a section that has no heading.
// corner: pinned to a corner of the nearest positioned parent (give the parent `relative`).
export default function SectionTag({
  n,
  mode = "inline",
  className = "",
  open = false,
}: {
  n: string;
  mode?: "inline" | "above" | "corner";
  className?: string;
  open?: boolean;
}) {
  if (!SHOW_ALL_SECTION_NUMBERS && !(open && SHOW_OPEN_TAGS)) return null;
  const place =
    mode === "corner"
      ? "absolute"
      : mode === "above"
        ? "mb-2 inline-block"
        : "mr-2.5 inline-block -translate-y-[0.15em] align-middle";
  return <span className={`${base} ${place} ${className}`}>{n}</span>;
}

// Block wrapper for "above" tags, so the tag sits on its own line.
export function TagRow({ n, className = "", open = false }: { n: string; className?: string; open?: boolean }) {
  if (!SHOW_ALL_SECTION_NUMBERS && !(open && SHOW_OPEN_TAGS)) return null;
  return (
    <div className={className}>
      <SectionTag n={n} mode="above" open={open} />
    </div>
  );
}

// A numbered empty space for something the client still has to send (a photo, a price, a description).
// With tags switched off it is a plain empty block with no text, so guests never see "to come".
export function Placeholder({ n, label, className = "" }: { n: string; label: string; className?: string }) {
  if (!SHOW_ALL_SECTION_NUMBERS && !SHOW_OPEN_TAGS) {
    return <div aria-hidden className={`bg-brand-sand ${className}`} />;
  }
  return (
    <div
      className={`relative flex items-center justify-center rounded-xl border-2 border-dashed border-rose-300 bg-rose-50/60 p-4 text-center text-sm font-medium text-rose-700 ${className}`}
    >
      <SectionTag n={n} mode="corner" open className="left-2 top-2" />
      <span>{label}</span>
    </div>
  );
}
