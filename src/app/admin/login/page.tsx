"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.replace("/admin");
      router.refresh();
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.error || "Couldn't log in. Please try again.");
      setBusy(false);
    }
  };

  const box = "mt-1 w-full rounded-xl border border-black/15 px-3 py-3 text-base outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-honey/40";
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-sand px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <h1 className="font-display text-2xl text-brand-dark">Wonderland admin</h1>
        <p className="mt-1 text-sm text-neutral-600">Log in to change the website.</p>
        <label className="mt-5 block text-sm font-semibold text-brand-dark">
          Password
          <input type="password" autoComplete="current-password" autoFocus required className={box} value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
        <button type="submit" disabled={busy} className="mt-6 w-full rounded-full bg-brand-honey px-6 py-3 text-sm font-bold text-brand-dark hover:bg-brand-honey-dark disabled:opacity-50">
          {busy ? "Logging in..." : "Log in"}
        </button>
      </form>
    </div>
  );
}
