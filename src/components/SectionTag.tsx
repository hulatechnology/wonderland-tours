// Section numbers for the client's feedback round (1.1 = home hero, 3.1.6 = Peninsula flow of the day, ...).
// Set to false to hide every number on the site once feedback is done.
export const SHOW_SECTION_NUMBERS = true;

const base =
  "pointer-events-none z-50 rounded-md bg-rose-600 px-1.5 py-0.5 font-mono text-[11px] font-bold leading-none text-white shadow ring-1 ring-white/70";

// Absolute: pins to a corner of the nearest positioned parent (give the parent `relative`).
// Inline: sits in the page flow just above the section, for sections without room to pin to.
export default function SectionTag({
  n,
  className = "left-2 top-2",
  inline = false,
}: {
  n: string;
  className?: string;
  inline?: boolean;
}) {
  if (!SHOW_SECTION_NUMBERS) return null;
  if (inline) return <span className={`${base} mb-2 inline-block w-fit ${className}`}>{n}</span>;
  return <span className={`${base} absolute ${className}`}>{n}</span>;
}
