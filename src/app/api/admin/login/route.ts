import { checkLogin, sessionCookie } from "@/lib/admin/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  if (!process.env.ADMIN_SECRET || !process.env.ADMIN_USERS) {
    return Response.json({ error: "The admin isn't switched on yet. Please try again later." }, { status: 503 });
  }
  const { password } = await request.json().catch(() => ({}));
  const user = typeof password === "string" ? checkLogin(password) : null;
  if (!user) {
    // Slows down anyone guessing passwords
    await new Promise((r) => setTimeout(r, 1000));
    return Response.json({ error: "That password isn't right." }, { status: 401 });
  }
  const c = sessionCookie(password);
  (await cookies()).set(c.name, c.value, c.options);
  return Response.json({ ok: true });
}
