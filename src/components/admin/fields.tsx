"use client";

import { useEffect, useRef, useState } from "react";
import { useAdmin } from "./AdminContext";
import type { Photo } from "@/data/types";

// Form pieces for the admin. Big tap targets: Andre and Alyson will often use a phone.

const box =
  "mt-1 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-base text-brand-dark outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-honey/40";

export function Section({ id, title, intro, children }: { id?: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
      <h2 className="text-xl font-medium text-brand-dark">{title}</h2>
      {intro && <p className="mt-1 text-sm text-neutral-600">{intro}</p>}
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

export function Label({ label, help, children }: { label: string; help?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-brand-dark">{label}</span>
      {help && <span className="block text-xs text-neutral-500">{help}</span>}
      {children}
    </label>
  );
}

export function Text({ label, help, value, onChange, placeholder }: { label: string; help?: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <Label label={label} help={help}>
      <input type="text" className={box} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Label>
  );
}

// Grows with its text so long paragraphs are easy to read and change
export function LongText({ label, help, value, onChange, rows = 3 }: { label: string; help?: string; value: string; onChange: (v: string) => void; rows?: number }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);
  return (
    <Label label={label} help={help}>
      <textarea ref={ref} rows={rows} className={`${box} resize-none leading-relaxed`} value={value} onChange={(e) => onChange(e.target.value)} />
    </Label>
  );
}

// A number box. Empty means "no value" (null).
export function NumberField({
  label,
  help,
  value,
  onChange,
  prefix,
  step = 1,
}: {
  label: string;
  help?: string;
  value: number | null | undefined;
  onChange: (v: number | null) => void;
  prefix?: string;
  step?: number;
}) {
  const [text, setText] = useState(value == null ? "" : String(value));
  const [seen, setSeen] = useState(value);
  // Keep in step when the value changes from outside (for example going back to an earlier version)
  if (value !== seen && !(Number.isNaN(value) && Number.isNaN(seen))) {
    setSeen(value);
    const typed = text.replace(/[\s,R$]/g, "");
    const matches = typed === "" ? value == null : Number(typed) === value;
    if (!matches && !Number.isNaN(value)) setText(value == null ? "" : String(value));
  }
  return (
    <Label label={label} help={help}>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute left-3 top-1/2 mt-0.5 -translate-y-1/2 text-base font-semibold text-neutral-500">{prefix}</span>}
        <input
          type="text"
          inputMode="decimal"
          step={step}
          className={`${box} ${prefix ? "pl-8" : ""}`}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const clean = e.target.value.replace(/[\s,R$]/g, "");
            onChange(clean === "" ? null : Number.isFinite(Number(clean)) ? Number(clean) : NaN);
          }}
        />
      </div>
      {text !== "" && !Number.isFinite(Number(text.replace(/[\s,R$]/g, ""))) && (
        <span className="mt-1 block text-xs font-semibold text-red-600">Numbers only, like 2200</span>
      )}
    </Label>
  );
}

export function Toggle({ label, help, checked, onChange }: { label: string; help?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/10 p-3">
      <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand-accent" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="block text-sm font-semibold text-brand-dark">{label}</span>
        {help && <span className="block text-xs text-neutral-500">{help}</span>}
      </span>
    </label>
  );
}

function move<T>(list: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= list.length) return list;
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function RowButtons({ index, count, onMove, onRemove, removeLabel = "Remove" }: { index: number; count: number; onMove: (dir: -1 | 1) => void; onRemove?: () => void; removeLabel?: string }) {
  const btn = "flex h-9 min-w-9 items-center justify-center rounded-lg border border-black/10 px-2 text-sm font-bold text-brand-dark disabled:opacity-30";
  return (
    <div className="flex shrink-0 gap-1">
      <button type="button" className={btn} disabled={index === 0} onClick={() => onMove(-1)} aria-label="Move up" title="Move up">↑</button>
      <button type="button" className={btn} disabled={index === count - 1} onClick={() => onMove(1)} aria-label="Move down" title="Move down">↓</button>
      {onRemove && (
        <button type="button" className={`${btn} text-red-700`} onClick={onRemove} aria-label={removeLabel} title={removeLabel}>✕</button>
      )}
    </div>
  );
}

export function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="rounded-full border-2 border-dashed border-brand-accent/50 px-4 py-2 text-sm font-bold text-brand-accent hover:bg-brand-sand">
      + {children}
    </button>
  );
}

// A list of short texts: highlights, what's included, rules...
export function TextList({
  label,
  help,
  items,
  onChange,
  addLabel = "Add another",
  long = false,
}: {
  label: string;
  help?: string;
  items: string[];
  onChange: (v: string[]) => void;
  addLabel?: string;
  long?: boolean;
}) {
  return (
    <div>
      <span className="text-sm font-semibold text-brand-dark">{label}</span>
      {help && <span className="block text-xs text-neutral-500">{help}</span>}
      <div className="mt-2 space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            {long ? (
              <AutoArea value={item} onChange={(v) => onChange(items.map((x, j) => (j === i ? v : x)))} />
            ) : (
              <input type="text" className={`${box} mt-0`} value={item} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} />
            )}
            <div className="pt-1">
              <RowButtons index={i} count={items.length} onMove={(d) => onChange(move(items, i, d))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <AddButton onClick={() => onChange([...items, ""])}>{addLabel}</AddButton>
      </div>
    </div>
  );
}

function AutoArea({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);
  return <textarea ref={ref} rows={2} className={`${box} mt-0 resize-none leading-relaxed`} value={value} onChange={(e) => onChange(e.target.value)} />;
}

// A list of small cards, each with its own fields: stops, questions, price options...
export function CardList<T>({
  label,
  help,
  items,
  onChange,
  blank,
  addLabel,
  title,
  render,
}: {
  label: string;
  help?: string;
  items: T[];
  onChange: (v: T[]) => void;
  blank: () => T;
  addLabel: string;
  title: (item: T, i: number) => string;
  render: (item: T, update: (patch: Partial<T>) => void) => React.ReactNode;
}) {
  return (
    <div>
      <span className="text-sm font-semibold text-brand-dark">{label}</span>
      {help && <span className="block text-xs text-neutral-500">{help}</span>}
      <div className="mt-2 space-y-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-xl border border-black/10 bg-brand-sand/40 p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="truncate text-sm font-bold text-brand-dark">{title(item, i)}</span>
              <RowButtons
                index={i}
                count={items.length}
                onMove={(d) => onChange(move(items, i, d))}
                onRemove={() => confirm(`Remove "${title(item, i)}"?`) && onChange(items.filter((_, j) => j !== i))}
              />
            </div>
            <div className="space-y-3">{render(item, (patch) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x))))}</div>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <AddButton onClick={() => onChange([...items, blank()])}>{addLabel}</AddButton>
      </div>
    </div>
  );
}

function useUpload(nameHint: string) {
  const { uploadPhoto } = useAdmin();
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState("");
  const upload = async (files: FileList | null): Promise<string[]> => {
    if (!files?.length) return [];
    setError("");
    setBusy(files.length);
    const done: string[] = [];
    for (const f of Array.from(files)) {
      try {
        done.push(await uploadPhoto(f, nameHint));
      } catch (e) {
        setError((e as Error).message);
      }
      setBusy((b) => b - 1);
    }
    return done;
  };
  return { upload, busy, error };
}

function PickButton({ multiple, onFiles, busy, children }: { multiple?: boolean; onFiles: (f: FileList | null) => void; busy: number; children: React.ReactNode }) {
  return (
    <label className={`inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-dark px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-accent ${busy ? "pointer-events-none opacity-60" : ""}`}>
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
        multiple={multiple}
        className="sr-only"
        onChange={(e) => {
          onFiles(e.target.files);
          e.target.value = "";
        }}
      />
      {busy ? `Uploading ${busy} photo${busy === 1 ? "" : "s"}...` : children}
    </label>
  );
}

// One photo: a cover, a hero, the About photo
export function PhotoField({ label, help, src, onChange, nameHint, allowEmpty }: { label: string; help?: string; src: string; onChange: (src: string) => void; nameHint: string; allowEmpty?: boolean }) {
  const { photoUrl } = useAdmin();
  const { upload, busy, error } = useUpload(nameHint);
  return (
    <div>
      <span className="text-sm font-semibold text-brand-dark">{label}</span>
      {help && <span className="block text-xs text-neutral-500">{help}</span>}
      <div className="mt-2 flex flex-wrap items-end gap-3">
        <div className="relative aspect-[4/3] w-48 overflow-hidden rounded-xl bg-neutral-200 ring-1 ring-black/10">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl(src)} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full items-center justify-center p-3 text-center text-xs text-neutral-500">No photo yet</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <PickButton busy={busy} onFiles={async (f) => { const [s] = await upload(f); if (s) onChange(s); }}>
            {src ? "Change photo" : "Add photo"}
          </PickButton>
          {allowEmpty && src && (
            <button type="button" className="text-left text-sm font-semibold text-red-700" onClick={() => onChange("")}>Remove photo</button>
          )}
        </div>
      </div>
      {error && <p className="mt-2 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

// A set of photos with captions: tour photos, Stay photos
export function PhotoGrid({
  label,
  help,
  photos,
  onChange,
  nameHint,
  cover,
  onCover,
}: {
  label: string;
  help?: string;
  photos: Photo[];
  onChange: (p: Photo[]) => void;
  nameHint: string;
  cover?: string;
  onCover?: (p: Photo) => void;
}) {
  const { photoUrl } = useAdmin();
  const { upload, busy, error } = useUpload(nameHint);
  const btn = "flex h-9 min-w-9 items-center justify-center rounded-lg bg-white/95 px-2 text-sm font-bold text-brand-dark shadow disabled:opacity-30";
  return (
    <div>
      <span className="text-sm font-semibold text-brand-dark">{label}</span>
      {help && <span className="block text-xs text-neutral-500">{help}</span>}
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p, i) => (
          <div key={p.src + i} className="overflow-hidden rounded-xl bg-white ring-1 ring-black/10">
            <div className="relative aspect-[4/3] bg-neutral-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoUrl(p.src)} alt="" className="h-full w-full object-cover" style={p.position ? { objectPosition: p.position } : undefined} />
              {cover === p.src && (
                <span className="absolute left-2 top-2 rounded-full bg-brand-honey px-2.5 py-1 text-xs font-bold text-brand-dark shadow">Cover</span>
              )}
              <div className="absolute bottom-2 right-2 flex gap-1">
                <button type="button" className={btn} disabled={i === 0} onClick={() => onChange(moveItem(photos, i, -1))} aria-label="Move earlier" title="Move earlier">←</button>
                <button type="button" className={btn} disabled={i === photos.length - 1} onClick={() => onChange(moveItem(photos, i, 1))} aria-label="Move later" title="Move later">→</button>
                <button
                  type="button"
                  className={`${btn} text-red-700`}
                  onClick={() => confirm("Remove this photo from the page?") && onChange(photos.filter((_, j) => j !== i))}
                  aria-label="Remove photo"
                  title="Remove photo"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="space-y-2 p-2">
              <input
                type="text"
                className="w-full rounded-lg border border-black/15 px-2 py-1.5 text-sm"
                placeholder="Caption, like Cape Point"
                value={p.place}
                onChange={(e) => onChange(photos.map((x, j) => (j === i ? { ...x, place: e.target.value } : x)))}
              />
              {onCover && cover !== p.src && (
                <button type="button" className="text-xs font-bold text-brand-accent" onClick={() => onCover(p)}>
                  ★ Use as cover photo
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <PickButton
          multiple
          busy={busy}
          onFiles={async (f) => {
            const added = await upload(f);
            if (added.length) onChange([...photos, ...added.map((src) => ({ src, alt: "", place: "" }))]);
          }}
        >
          + Add photos
        </PickButton>
      </div>
      {error && <p className="mt-2 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

function moveItem<T>(list: T[], i: number, dir: -1 | 1) {
  return move(list, i, dir);
}
