import { requireUser } from "@/lib/admin/auth";
import { listHistory, mode } from "@/lib/admin/store";

export async function GET(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) return user;
  try {
    return Response.json({ entries: await listHistory(), mode: mode() });
  } catch (e) {
    console.error(e);
    return Response.json({ error: `Couldn't load the history: ${(e as Error).message}` }, { status: 500 });
  }
}
