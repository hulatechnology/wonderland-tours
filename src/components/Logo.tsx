// Honeycomb mark: a nod to the client's line "Like a bee to honey".
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden>
        <path d="M20 2 35.6 11v18L20 38 4.4 29V11Z" fill="#E9A825" />
        <path d="M20 10.5 27.8 15v9L20 28.5 12.2 24v-9Z" fill={light ? "#0F3443" : "#fff"} opacity="0.9" />
      </svg>
      <span className={`font-display text-lg font-semibold leading-[1.05] ${light ? "text-white" : "text-brand-dark"}`}>
        Cape Wonderland
        <span className="block text-xs font-sans font-semibold uppercase tracking-[0.22em] text-brand-accent">Tours</span>
      </span>
    </span>
  );
}
