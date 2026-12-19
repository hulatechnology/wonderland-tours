"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Photo as GuestPhoto } from "@/data/types";

interface Props {
  photos: GuestPhoto[];
  // "scroll": one swipeable row (home page). "grid": tiles wrap onto rows (tour pages, About).
  layout?: "scroll" | "grid";
  gridClassName?: string;
}

export default function GuestGallery({ photos, layout = "grid", gridClassName }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, step]);

  const scrollRow = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const tiles = photos.map((photo, i) => (
    <button
      key={photo.src}
      type="button"
      onClick={() => setOpen(i)}
      aria-label={`View photo: ${photo.alt || photo.place}`}
      className={`group relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-200 text-left ${
        layout === "scroll" ? "w-44 shrink-0 snap-start sm:w-56" : "w-full"
      }`}
    >
      <Image
        src={photo.src}
        alt={photo.alt || photo.place}
        fill
        sizes="(min-width: 640px) 256px, 176px"
        className="object-cover transition duration-300 group-hover:scale-105"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 text-xs font-semibold text-white">
        {photo.place}
      </span>
    </button>
  ));

  const current = open === null ? null : photos[open];

  return (
    <>
      {layout === "scroll" ? (
        <div className="relative">
          <div
            ref={rowRef}
            className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tiles}
          </div>
          <button
            type="button"
            aria-label="Scroll photos left"
            onClick={() => scrollRow(-1)}
            className="absolute -left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl text-brand-dark shadow-md ring-1 ring-black/10 transition hover:bg-neutral-50 lg:flex"
          >
            <span aria-hidden>‹</span>
          </button>
          <button
            type="button"
            aria-label="Scroll photos right"
            onClick={() => scrollRow(1)}
            className="absolute -right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl text-brand-dark shadow-md ring-1 ring-black/10 transition hover:bg-neutral-50 lg:flex"
          >
            <span aria-hidden>›</span>
          </button>
        </div>
      ) : (
        <div className={gridClassName ?? "grid grid-cols-3 gap-2 sm:gap-3"}>{tiles}</div>
      )}

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt || current.place}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(null)}
        >
          <div
            className="relative h-[80vh] w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt || current.place}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              quality={95}
              className="object-contain"
            />
          </div>
          <p className="absolute inset-x-0 bottom-4 px-16 text-center text-sm text-white/90">
            {current.place}
          </p>
          <button
            type="button"
            aria-label="Close photo"
            onClick={() => setOpen(null)}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25"
          >
            <span aria-hidden>✕</span>
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-3xl text-white hover:bg-white/25"
              >
                <span aria-hidden>‹</span>
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-3xl text-white hover:bg-white/25"
              >
                <span aria-hidden>›</span>
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
