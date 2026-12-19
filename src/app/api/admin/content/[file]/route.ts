import { requireUser } from "@/lib/admin/auth";
import { ConflictError, isContentFile, mode, photoBaseUrl, readContent, saveContent, type Pending } from "@/lib/admin/store";
import { isInvalid, validate } from "@/lib/admin/validate";

function problem(e: unknown) {
  console.error(e);
  if (e instanceof ConflictError) {
    return Response.json(
      { error: "Someone else saved changes here a moment ago. Copy anything you typed, then reload the page.", conflict: true },
      { status: 409 }
    );
  }
  if (isInvalid(e)) return Response.json({ error: e.message }, { status: 400 });
  return Response.json({ error: `Something went wrong: ${(e as Error).message}` }, { status: 500 });
}

export async function GET(request: Request, ctx: RouteContext<"/api/admin/content/[file]">) {
  const user = await requireUser(request);
  if (user instanceof Response) return user;
  const { file } = await ctx.params;
  if (!isContentFile(file)) return Response.json({ error: "Unknown section." }, { status: 404 });
  try {
    const { data, version } = await readContent(file);
    return Response.json({ data, version, mode: mode(), photoBase: photoBaseUrl() });
  } catch (e) {
    return problem(e);
  }
}

export async function PUT(request: Request, ctx: RouteContext<"/api/admin/content/[file]">) {
  const user = await requireUser(request);
  if (user instanceof Response) return user;
  const { file } = await ctx.params;
  if (!isContentFile(file)) return Response.json({ error: "Unknown section." }, { status: 404 });
  try {
    const body = await request.json();
    const pending: Pending[] = Array.isArray(body.pending) ? body.pending : [];
    for (const p of pending) {
      if (!/^public\/images\/uploads\/[a-z0-9-]+\.jpg$/.test(p?.path) || !/^[0-9a-f]{40}$/.test(p?.sha)) {
        return Response.json({ error: "A photo upload is broken. Remove it and add it again." }, { status: 400 });
      }
    }
    const data = validate(file, body.data);
    const message = typeof body.message === "string" && body.message.trim() ? body.message.trim().slice(0, 120) : `Changed ${file}`;
    const saved = await saveContent({ file, data, version: String(body.version), pending, message, by: user.name });
    return Response.json({ ...saved, data, mode: mode() });
  } catch (e) {
    return problem(e);
  }
}
