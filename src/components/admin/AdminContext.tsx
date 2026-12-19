"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

// Shared by every admin screen: uploaded photos waiting to be saved, how to show a photo, and
// whether there are unsaved changes (so leaving the page asks first).

export interface Pending {
  path: string;
  sha: string;
}

interface Ctx {
  photoUrl: (src: string) => string;
  setPhotoBase: (base: string) => void;
  uploadPhoto: (file: File, nameHint: string) => Promise<string>;
  takePending: () => Pending[];
  putBackPending: (list: Pending[]) => void;
  dirty: boolean;
  setDirty: (d: boolean) => void;
}

const AdminCtx = createContext<Ctx | null>(null);

export function useAdmin() {
  const c = useContext(AdminCtx);
  if (!c) throw new Error("useAdmin outside AdminProvider");
  return c;
}

const MAX_SIDE = 2000;
const MAX_BYTES = 3.5 * 1024 * 1024;

// Phone photos are 5-10 MB. Shrink to at most 2000 px on the long side and save as JPEG, in the browser,
// before uploading.
async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("This photo can't be opened here. Choose a JPG or PNG photo."));
      i.src = url;
    });
    const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const g = canvas.getContext("2d")!;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.82, 0.72, 0.6]) {
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality));
      if (blob && blob.size <= MAX_BYTES) return blob;
    }
    throw new Error("That photo is too big, even after shrinking it.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [photoBase, setPhotoBase] = useState("");
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const pending = useRef<Pending[]>([]);
  const [dirty, setDirty] = useState(false);

  const photoUrl = useCallback(
    (src: string) => (src ? previews[src] ?? `${photoBase}${src}` : ""),
    [previews, photoBase]
  );

  const uploadPhoto = useCallback(async (file: File, nameHint: string) => {
    const blob = await shrink(file);
    const form = new FormData();
    form.append("file", blob, "photo.jpg");
    form.append("name", nameHint);
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const json = await res.json().catch(() => ({ error: "The photo didn't upload. Please try again." }));
    if (!res.ok) throw new Error(json.error);
    if (json.pending) pending.current.push(json.pending);
    const preview = URL.createObjectURL(blob);
    setPreviews((p) => ({ ...p, [json.src]: preview }));
    return json.src as string;
  }, []);

  const putBackPending = useCallback((list: Pending[]) => {
    pending.current = [...list, ...pending.current];
  }, []);

  const takePending = useCallback(() => {
    const list = pending.current;
    pending.current = [];
    return list;
  }, []);

  // Closing the tab or reloading with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Clicking a link inside the admin with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || !a.href) return;
      if (!confirm("You have changes that aren't saved. Leave without saving?")) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        setDirty(false);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [dirty]);

  const value = useMemo(
    () => ({ photoUrl, setPhotoBase, uploadPhoto, takePending, putBackPending, dirty, setDirty }),
    [photoUrl, uploadPhoto, takePending, putBackPending, dirty]
  );
  return <AdminCtx.Provider value={value}>{children}</AdminCtx.Provider>;
}

export type SaveState = { kind: "idle" } | { kind: "saving" } | { kind: "saved"; mode: string } | { kind: "error"; message: string };

// Loads one content file and saves it back
export function useContent<T>(file: "tours" | "settings" | "pages" | "stay") {
  const { setPhotoBase, takePending, putBackPending, setDirty, dirty } = useAdmin();
  const [data, setData] = useState<T | null>(null);
  // As it was at the last save (or when the screen opened), for "Discard changes"
  const [saved, setSaved] = useState<T | null>(null);
  const [version, setVersion] = useState("");
  const [loadError, setLoadError] = useState("");
  const [save, setSave] = useState<SaveState>({ kind: "idle" });

  useEffect(() => {
    let live = true;
    fetch(`/api/admin/content/${file}`, { cache: "no-store" })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error);
        if (!live) return;
        setData(json.data);
        setSaved(json.data);
        setVersion(json.version);
        setPhotoBase(json.photoBase);
      })
      .catch((e) => live && setLoadError(e.message || "Couldn't load. Please reload the page."));
    return () => {
      live = false;
    };
  }, [file, setPhotoBase]);

  // Leaving a screen clears its unsaved flag
  useEffect(() => () => setDirty(false), [setDirty]);

  const update = useCallback(
    (next: T | ((d: T) => T)) => {
      setData((d) => (d === null ? d : typeof next === "function" ? (next as (d: T) => T)(d) : next));
      setDirty(true);
      setSave((s) => (s.kind === "saving" ? s : { kind: "idle" }));
    },
    [setDirty]
  );

  const saveNow = useCallback(
    async (message: string, override?: T) => {
      const body = override ?? data;
      if (body === null) return false;
      if (hasBadNumber(body)) {
        setSave({ kind: "error", message: "One of the number boxes has letters in it. Fix the box marked in red, then save." });
        return false;
      }
      setSave({ kind: "saving" });
      const pending = takePending();
      try {
        const res = await fetch(`/api/admin/content/${file}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: body, version, pending, message }),
        });
        const json = await res.json().catch(() => ({ error: "No answer from the website. Check your internet and try again." }));
        if (!res.ok) {
          // The photos weren't saved; keep them for the next try
          putBackPending(pending);
          throw new Error(json.error);
        }
        setData(json.data);
        setSaved(json.data);
        setVersion(json.version);
        setDirty(false);
        setSave({ kind: "saved", mode: json.mode });
        return true;
      } catch (e) {
        setSave({ kind: "error", message: (e as Error).message });
        return false;
      }
    },
    [data, version, file, takePending, putBackPending, setDirty]
  );

  const discard = useCallback(() => {
    setData(saved);
    setDirty(false);
    setSave({ kind: "idle" });
  }, [saved, setDirty]);

  return { data, update, save: saveNow, discard, saveState: save, loadError, dirty };
}

function hasBadNumber(v: unknown): boolean {
  if (typeof v === "number") return !Number.isFinite(v);
  if (Array.isArray(v)) return v.some(hasBadNumber);
  if (v && typeof v === "object") return Object.values(v).some(hasBadNumber);
  return false;
}
