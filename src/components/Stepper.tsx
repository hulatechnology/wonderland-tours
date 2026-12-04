export default function Stepper({
  value,
  onChange,
  min = 0,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 text-lg font-semibold text-brand-dark transition disabled:opacity-30 hover:bg-neutral-100"
      >
        &minus;
      </button>
      <span className="w-5 text-center text-sm font-semibold text-brand-dark">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label="Increase"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 text-lg font-semibold text-brand-dark transition hover:bg-neutral-100"
      >
        +
      </button>
    </div>
  );
}
