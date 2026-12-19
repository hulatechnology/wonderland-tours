"use client";

import type { SaveState } from "./AdminContext";

// Fixed to the bottom of the screen on every editing page
export default function SaveBar({
  dirty,
  state,
  onSave,
  onDiscard,
  label = "Save changes",
}: {
  dirty: boolean;
  state: SaveState;
  onSave: () => void;
  onDiscard: () => void;
  label?: string;
}) {
  let note: React.ReactNode = dirty ? "You have changes that aren't saved yet." : "No changes yet.";
  let tone = dirty ? "text-brand-dark" : "text-neutral-500";
  if (state.kind === "saving") note = "Saving...";
  if (state.kind === "saved" && !dirty) {
    tone = "text-emerald-700";
    note =
      state.mode === "github"
        ? "Saved. Your changes will be on the website in about 2 minutes."
        : "Saved on this computer only (practice mode). The live website hasn't changed.";
  }
  if (state.kind === "error") {
    tone = "text-red-700";
    note = state.message;
  }
  return (
    <>
      <div aria-hidden className="h-24" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <p className={`text-sm font-semibold ${tone}`} role="status">{note}</p>
          <div className="flex shrink-0 flex-col-reverse items-stretch gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          {dirty && state.kind !== "saving" && (
            <button
              type="button"
              onClick={() => confirm("Throw away the changes you haven't saved? The page goes back to how it was at the last save.") && onDiscard()}
              className="rounded-full px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-50"
            >
              Discard changes
            </button>
          )}
          <button
            type="button"
            onClick={onSave}
            disabled={!dirty || state.kind === "saving"}
            className="shrink-0 rounded-full bg-brand-honey px-6 py-3 text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark disabled:opacity-40"
          >
            {state.kind === "saving" ? "Saving..." : label}
          </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function Loading({ error }: { error?: string }) {
  return (
    <p className={`py-20 text-center ${error ? "font-semibold text-red-700" : "text-neutral-500"}`}>{error || "Loading..."}</p>
  );
}
