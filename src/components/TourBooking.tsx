"use client";

import { useState } from "react";
import Stepper from "@/components/Stepper";
import DiscountChips from "@/components/DiscountChips";
import SectionTag from "@/components/SectionTag";
import { formatRand, formatUsd } from "@/lib/price";
import { bookingMessage, tourEnquiryMessage, waLink } from "@/lib/whatsapp";
import type { Tour } from "@/data/types";

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const inputClass =
  "mt-1 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm text-brand-dark outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-honey/40";

export default function TourBooking({ tour, tag }: { tour: Tour; tag?: string }) {
  const [optionIndex, setOptionIndex] = useState(0);
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [pickup, setPickup] = useState("");
  const [name, setName] = useState("");
  const [tried, setTried] = useState(false);

  const option = tour.options[optionIndex];
  const missing = [!date && "a date", !name.trim() && "your name"].filter(Boolean) as string[];

  const send = () => {
    if (missing.length) {
      setTried(true);
      return;
    }
    const message = bookingMessage({
      tourName: tour.name,
      optionLabel: option.label,
      date,
      adults,
      children,
      pickup,
      name,
    });
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-medium text-brand-dark">{tag && <SectionTag n={tag} />}Book this tour</h2>
      <div className="mt-2 border-b border-black/10 pb-4">
        {option.fromZAR === null ? (
          <span className="text-2xl font-bold text-brand-accent">Price on request</span>
        ) : (
          <p className="text-neutral-500">
            From <span className="text-3xl font-bold text-brand-accent">{formatRand(option.fromZAR)}</span> per person
            <span className="block text-sm font-medium">≈&nbsp;{formatUsd(option.fromZAR)} per person</span>
          </p>
        )}
        {tour.standardPricing && <DiscountChips className="mt-3" />}
      </div>

      {/* Options */}
      <fieldset className="mt-4 space-y-2">
        <legend className="sr-only">Choose your option</legend>
        {tour.options.map((o, i) => {
          const active = i === optionIndex;
          return (
            <label
              key={o.label}
              className={`block cursor-pointer rounded-xl border p-3.5 transition ${
                active ? "border-brand-accent bg-brand-sand ring-1 ring-brand-accent" : "border-black/10 hover:border-black/25"
              }`}
            >
              <input
                type="radio"
                name="option"
                className="sr-only"
                checked={active}
                onChange={() => setOptionIndex(i)}
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-brand-dark">{o.label}</div>
                  <div className="text-xs text-neutral-500">
                    {o.hours}
                    {o.start ? ` · ${o.start}` : ""}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  {o.fromZAR === null ? (
                    <span className="text-sm font-bold text-brand-accent">Price on request</span>
                  ) : (
                    <>
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-neutral-500">From</span>
                      <span className="font-bold text-brand-accent">{formatRand(o.fromZAR)}</span>
                      <span className="text-xs text-neutral-500"> pp</span>
                      <span className="block text-xs text-neutral-500">≈&nbsp;{formatUsd(o.fromZAR)}</span>
                    </>
                  )}
                </div>
              </div>
              {o.priceNote && <p className="mt-1.5 text-xs text-neutral-600">{o.priceNote}</p>}
              {o.familyPrice && (
                <p className="mt-2 inline-block rounded-full bg-brand-honey px-3 py-1 text-xs font-bold text-brand-dark">
                  Family of 4: {formatRand(o.familyPrice)} (≈&nbsp;{formatUsd(o.familyPrice)})
                </p>
              )}
              {o.whatAwaits && active && (
                <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-neutral-600">
                  {o.whatAwaits.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </label>
          );
        })}
      </fieldset>

      {/* Details */}
      <div className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-brand-dark">
          {tour.options.length > 1 || tour.priceOnRequest ? "Start date" : "Date"}
          <input
            type="date"
            min={todayISO()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${inputClass} ${tried && !date ? "border-red-500" : ""}`}
          />
        </label>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-brand-dark">Adults</span>
            <Stepper value={adults} onChange={setAdults} min={1} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-brand-dark">
              Children <span className="font-normal text-neutral-500">(under 13)</span>
            </span>
            <Stepper value={children} onChange={setChildren} />
          </div>
        </div>

        <label className="block text-sm font-medium text-brand-dark">
          Pickup address
          <input
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Hotel or street address"
            className={inputClass}
          />
        </label>

        <label className="block text-sm font-medium text-brand-dark">
          Your name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className={`${inputClass} ${tried && !name.trim() ? "border-red-500" : ""}`}
          />
        </label>
      </div>

      {tried && missing.length > 0 && (
        <p className="mt-3 text-sm text-red-600">Please add {missing.join(" and ")}.</p>
      )}

      <button
        type="button"
        onClick={send}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#1DA851]"
      >
        <WhatsAppIcon />
        Book on WhatsApp
      </button>
      <p className="mt-2 text-center text-xs text-neutral-500">
        Opens WhatsApp with your booking filled in. We&apos;ll confirm your date.
      </p>

      <a
        href={waLink(tourEnquiryMessage(tour.name))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 block text-center text-sm font-semibold text-[#128C4A] underline-offset-4 hover:underline"
      >
        Just have a question? Ask on WhatsApp
      </a>
    </div>
  );
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.16c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.8-4.16-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.65.5.24.6.83 2.06.9 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.19-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.37Z" />
    </svg>
  );
}
