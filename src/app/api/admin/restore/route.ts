import { requireUser } from "@/lib/admin/auth";
import { mode, restore } from "@/lib/admin/store";

export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) return user;
  try {
    const { id, label } = await request.json();
    await restore(String(id), String(label || "earlier").slice(0, 60), user.name);
    return Response.json({ ok: true, mode: mode() });
  } catch (e) {
    console.error(e);
    return Response.json({ error: `Couldn't go back to that version: ${(e as Error).message}` }, { status: 500 });
  }
}
