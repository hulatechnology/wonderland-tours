import { requireUser } from "@/lib/admin/auth";
import { uploadPhoto } from "@/lib/admin/store";

// Photos arrive already shrunk by the browser (Vercel refuses anything over about 4.5 MB)
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) return user;
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof Blob)) return Response.json({ error: "No photo was sent." }, { status: 400 });
    if (file.size > MAX_BYTES) return Response.json({ error: "That photo is too big. Try a smaller one." }, { status: 400 });
    const bytes = Buffer.from(await file.arrayBuffer());
    // Must really be a JPEG photo (the browser converts every photo to JPEG before sending)
    if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) {
      return Response.json({ error: "That file isn't a photo the website can use. Choose a JPG or PNG photo." }, { status: 400 });
    }
    const name = String(form.get("name") || "photo");
    return Response.json(await uploadPhoto(bytes, name));
  } catch (e) {
    console.error(e);
    return Response.json({ error: `The photo didn't upload: ${(e as Error).message}` }, { status: 500 });
  }
}
