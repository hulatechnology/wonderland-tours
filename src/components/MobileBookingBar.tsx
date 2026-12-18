"use client";

import { useEffect, useState } from "react";
import { formatRand, formatUsd } from "@/lib/price";
import SectionTag from "@/components/SectionTag";

// Phones only: a bar fixed to the bottom of the screen with the price and a Book button that jumps to
// the booking box. It hides while the booking box itself is on screen.
export default function MobileBookingBar({ price }: { price: number | null }) {
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("book");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setBookingVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Keeps the bar from covering the end of the page */}
      <div aria-hidden className="h-20 lg:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-transform duration-300 lg:hidden ${
          bookingVisible ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <SectionTag n="5.4" mode="corner" className="-top-3.5 left-3" />
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div>
            {price === null ? (
              <span className="font-bold text-brand-accent">Price on request</span>
            ) : (
              <>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500">From</span>
                <span className="text-xl font-bold text-brand-accent">{formatRand(price)}</span>
                <span className="text-sm text-neutral-500"> pp · ≈&nbsp;{formatUsd(price)}</span>
              </>
            )}
          </div>
          <a
            href="#book"
            className="rounded-full bg-brand-honey px-7 py-3 text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark"
          >
            Book now
          </a>
        </div>
      </div>
    </>
  );
}
