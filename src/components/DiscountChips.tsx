import { DISCOUNT_CHIPS } from "@/lib/price";
import { CheckCircleIcon } from "@/components/Icons";

export default function DiscountChips({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {DISCOUNT_CHIPS.map((c) => (
        <li key={c} className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-600/25">
          <CheckCircleIcon className="h-3.5 w-3.5 text-emerald-600" />
          {c}
        </li>
      ))}
    </ul>
  );
}
