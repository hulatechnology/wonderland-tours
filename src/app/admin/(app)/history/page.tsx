"use client";

import { useCallback, useEffect, useState } from "react";
import { Loading } from "@/components/admin/SaveBar";

interface Entry {
  id: string;
  date: string;
  message: string;
  by: string;
}

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg", weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export default function HistoryAdmin() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [mode, setMode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [done, setDone] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/history", { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) return setError(json.error);
    setEntries(json.entries);
    setMode(json.mode);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const restore = async (e: Entry) => {
    const label = when(e.date);
    if (!confirm(`Put all the tours, prices and page text back to how they were after this save?\n\n${e.message} (${label})\n\nPhotos you added since then are kept, but won't be on the pages.`)) return;
    setBusy(e.id);
    setDone("");
    const res = await fetch("/api/admin/restore", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: e.id, label }),
    });
    const json = await res.json().catch(() => ({ error: "No answer from the website. Please try again." }));
    setBusy("");
    if (!res.ok) return setError(json.error);
    setDone(
      json.mode === "github"
        ? `Done. The website goes back to the version from ${label} in about 2 minutes.`
        : `Done (practice mode, on this computer only). Back to the version from ${label}.`
    );
    load();
  };

  if (!entries) return <Loading error={error} />;

  return (
    <div>
      <h1 className="text-3xl font-medium text-brand-dark">History & undo</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Every save, newest first. If something went wrong, go back to the last version that was right. Going back is
        saved as a new version too, so it can be undone the same way.
      </p>
      {done && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{done}</p>}
      {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
      {entries.length === 0 && <p className="mt-6 text-neutral-500">Nothing saved yet{mode === "local" ? " on this computer" : ""}.</p>}
      <ol className="mt-6 space-y-2">
        {entries.map((e, i) => (
          <li key={e.id} className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
            <div className="min-w-0">
              <p className="font-semibold text-brand-dark">{e.message}</p>
              <p className="text-xs text-neutral-500">
                {when(e.date)} · {e.by}
              </p>
            </div>
            {i === 0 ? (
              <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">Current</span>
            ) : (
              <button
                type="button"
                disabled={!!busy}
                onClick={() => restore(e)}
                className="shrink-0 rounded-full border border-brand-dark px-4 py-2 text-xs font-bold text-brand-dark hover:bg-brand-dark hover:text-white disabled:opacity-40"
              >
                {busy === e.id ? "Going back..." : "Go back to this"}
              </button>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
