import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

// Logging in to the admin needs only a password. The passwords come from the ADMIN_USERS setting
// (in .env.local, and in Vercel's settings when live). The name is what History shows for each save:
//   ADMIN_USERS=[{"name":"Andre","password":"..."},{"name":"Alyson","password":"..."}]
// One entry = one shared password. Give each person their own password to see who saved what.
// ADMIN_SECRET is any long random text; it signs the login cookie so it can't be faked.

export interface AdminUser {
  name: string;
}

interface StoredUser extends AdminUser {
  password: string;
}

const COOKIE = "wl_admin";
const MAX_AGE_DAYS = 30;

function users(): StoredUser[] {
  try {
    const list = JSON.parse(process.env.ADMIN_USERS || "[]");
    return Array.isArray(list) ? list.filter((u) => u && typeof u.password === "string" && u.password.length > 0) : [];
  } catch {
    return [];
  }
}

function secret(): string {
  const s = process.env.ADMIN_SECRET;
  if (!s || s.length < 16) throw new Error("ADMIN_SECRET is not set (needs at least 16 characters).");
  return s;
}

const sha = (s: string) => createHash("sha256").update(s).digest();

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

// Ties a login to the password it used, so changing a password logs out everyone who used the old one
const fingerprint = (password: string) => sign(`pw:${password}`).slice(0, 16);

export function checkLogin(password: string): AdminUser | null {
  let match: StoredUser | null = null;
  // Check every entry, so the time taken doesn't hint at which one matched
  for (const u of users()) {
    if (timingSafeEqual(sha(password), sha(u.password)) && !match) match = u;
  }
  return match ? { name: match.name || "Admin" } : null;
}

function findByFingerprint(fp: string): StoredUser | undefined {
  return users().find((u) => fingerprint(u.password) === fp);
}

export function sessionCookie(password: string) {
  const payload = Buffer.from(
    JSON.stringify({ p: fingerprint(password), x: Date.now() + MAX_AGE_DAYS * 86400_000 })
  ).toString("base64url");
  return {
    name: COOKIE,
    value: `${payload}.${sign(payload)}`,
    options: {
      httpOnly: true,
      sameSite: "strict" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: MAX_AGE_DAYS * 86400,
    },
  };
}

export const SESSION_COOKIE = COOKIE;

function readSession(value: string | undefined): AdminUser | null {
  if (!value) return null;
  const [payload, sig] = value.split(".");
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const { p, x } = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof x !== "number" || x < Date.now()) return null;
    // A password removed or changed in ADMIN_USERS stops working straight away
    const user = findByFingerprint(String(p));
    return user ? { name: user.name || "Admin" } : null;
  } catch {
    return null;
  }
}

export async function currentUser(): Promise<AdminUser | null> {
  const store = await cookies();
  return readSession(store.get(COOKIE)?.value);
}

// For the admin's own API: the signed-in user, or a response to send back instead
export async function requireUser(request: Request): Promise<AdminUser | Response> {
  // Only accept changes sent from the admin pages themselves
  if (request.method !== "GET") {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (!origin || !host || new URL(origin).host !== host) {
      return Response.json({ error: "Not allowed." }, { status: 403 });
    }
  }
  const user = await currentUser();
  if (!user) return Response.json({ error: "You've been logged out. Please log in again." }, { status: 401 });
  return user;
}
