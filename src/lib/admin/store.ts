import { createHash, randomBytes } from "crypto";
import { promises as fs } from "fs";
import path from "path";

// Where the admin reads and saves the site's content.
//  - "github" (live): when GITHUB_TOKEN is set. Every save is one commit on the site's repo, which makes
//    Vercel rebuild the site (about 2 minutes). Every save is therefore also a version you can go back to.
//  - "local" (practice): no token. Saves change the files on this computer only, and keep a copy of each
//    version in .admin-history/ so undo can be tried out too.

export const CONTENT_FILES = ["tours", "settings", "pages", "stay"] as const;
export type ContentFile = (typeof CONTENT_FILES)[number];

export const UPLOAD_DIR = "public/images/uploads";

const contentPath = (file: ContentFile) => `src/content/${file}.json`;

export function isContentFile(name: string): name is ContentFile {
  return (CONTENT_FILES as readonly string[]).includes(name);
}

export type Mode = "github" | "local";

export function mode(): Mode {
  if (process.env.GITHUB_TOKEN) return "github";
  if (process.env.VERCEL) throw new Error("The admin isn't connected to GitHub yet (GITHUB_TOKEN is missing in Vercel).");
  return "local";
}

const REPO = () => process.env.GITHUB_REPO || "hulatechnology/wonderland-tours";
const BRANCH = () => process.env.GITHUB_BRANCH || "main";

// Where the admin can show a photo from, before and after the site has rebuilt
export function photoBaseUrl(): string {
  return mode() === "github" ? `https://raw.githubusercontent.com/${REPO()}/${BRANCH()}/public` : "";
}

export interface Pending {
  path: string; // public/images/uploads/....jpg
  sha: string; // GitHub blob, uploaded already but not yet part of a save
}

export interface HistoryEntry {
  id: string;
  date: string; // ISO
  message: string;
  by: string;
}

export class ConflictError extends Error {}

// ---------- GitHub ----------

async function gh<T = unknown>(route: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`https://api.github.com/repos/${REPO()}${route}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`GitHub ${res.status} on ${route}: ${text.slice(0, 300)}`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return res.json() as Promise<T>;
}

async function ghReadFile(filePath: string, ref = BRANCH()): Promise<{ text: string; sha: string } | null> {
  try {
    const f = await gh<{ content: string; sha: string; encoding: string }>(
      `/contents/${filePath}?ref=${encodeURIComponent(ref)}`
    );
    return { text: Buffer.from(f.content, f.encoding as BufferEncoding).toString("utf8"), sha: f.sha };
  } catch (e) {
    if ((e as { status?: number }).status === 404) return null;
    throw e;
  }
}

type TreeItem = { path: string; mode: "100644"; type: "blob"; sha?: string; content?: string };

// One commit with all the changed files, on top of the branch as it is now
async function ghCommit(items: TreeItem[], message: string): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const ref = await gh<{ object: { sha: string } }>(`/git/ref/heads/${BRANCH()}`);
    const head = await gh<{ tree: { sha: string } }>(`/git/commits/${ref.object.sha}`);
    const tree = await gh<{ sha: string }>(`/git/trees`, {
      method: "POST",
      body: JSON.stringify({ base_tree: head.tree.sha, tree: items }),
    });
    const commit = await gh<{ sha: string }>(`/git/commits`, {
      method: "POST",
      body: JSON.stringify({ message, tree: tree.sha, parents: [ref.object.sha] }),
    });
    try {
      await gh(`/git/refs/heads/${BRANCH()}`, { method: "PATCH", body: JSON.stringify({ sha: commit.sha, force: false }) });
      return commit.sha;
    } catch (e) {
      // Someone else committed in between: build the commit again on top of theirs
      if ((e as { status?: number }).status !== 422) throw e;
    }
  }
  throw new Error("Couldn't save: the site was changing at the same moment. Please try again.");
}

// ---------- On this computer ----------

const root = () => process.cwd();
const historyDir = () => path.join(root(), ".admin-history");
const hash = (text: string) => createHash("sha1").update(text).digest("hex");

async function localSnapshot(message: string, by: string) {
  const id = `${new Date().toISOString().replace(/[:.]/g, "-")}-${randomBytes(2).toString("hex")}`;
  const dir = path.join(historyDir(), id);
  await fs.mkdir(dir, { recursive: true });
  for (const f of CONTENT_FILES) {
    await fs.copyFile(path.join(root(), contentPath(f)), path.join(dir, `${f}.json`));
  }
  await fs.writeFile(path.join(dir, "meta.json"), JSON.stringify({ date: new Date().toISOString(), message, by }));
}

// ---------- Used by the admin's API ----------

export async function readContent(file: ContentFile): Promise<{ data: unknown; version: string }> {
  if (mode() === "github") {
    const f = await ghReadFile(contentPath(file));
    if (!f) throw new Error(`${contentPath(file)} is missing on GitHub.`);
    return { data: JSON.parse(f.text), version: f.sha };
  }
  const text = await fs.readFile(path.join(root(), contentPath(file)), "utf8");
  return { data: JSON.parse(text), version: hash(text) };
}

export const toText = (data: unknown) => JSON.stringify(data, null, 2) + "\n";

export async function saveContent(opts: {
  file: ContentFile;
  data: unknown;
  version: string;
  pending: Pending[];
  message: string;
  by: string;
}): Promise<{ version: string }> {
  const text = toText(opts.data);
  const message = `Admin: ${opts.message} (${opts.by})`;

  if (mode() === "github") {
    const current = await ghReadFile(contentPath(opts.file));
    if (current && current.sha !== opts.version) throw new ConflictError();
    const items: TreeItem[] = [
      { path: contentPath(opts.file), mode: "100644", type: "blob", content: text },
      ...opts.pending.map((p) => ({ path: p.path, mode: "100644" as const, type: "blob" as const, sha: p.sha })),
    ];
    await ghCommit(items, message);
    const saved = await ghReadFile(contentPath(opts.file));
    return { version: saved!.sha };
  }

  const file = path.join(root(), contentPath(opts.file));
  const before = await fs.readFile(file, "utf8");
  if (hash(before) !== opts.version) throw new ConflictError();
  // Keep the starting point too, so the first save can be undone
  const hasHistory = await fs.readdir(historyDir()).then((d) => d.length > 0, () => false);
  if (!hasHistory) await localSnapshot("Starting point, before any admin changes", "website");
  await fs.writeFile(file, text);
  await localSnapshot(message.replace(/^Admin: /, "").replace(/ \([^)]*\)$/, ""), opts.by);
  return { version: hash(text) };
}

export async function uploadPhoto(bytes: Buffer, nameHint: string): Promise<{ src: string; pending?: Pending }> {
  const slug =
    nameHint
      .toLowerCase()
      .replace(/\.[a-z0-9]+$/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "photo";
  const name = `${slug}-${randomBytes(3).toString("hex")}.jpg`;
  const repoPath = `${UPLOAD_DIR}/${name}`;
  const src = `/images/uploads/${name}`;

  if (mode() === "github") {
    // Stored on GitHub now; it becomes part of the site with the next save
    const blob = await gh<{ sha: string }>(`/git/blobs`, {
      method: "POST",
      body: JSON.stringify({ content: bytes.toString("base64"), encoding: "base64" }),
    });
    return { src, pending: { path: repoPath, sha: blob.sha } };
  }
  await fs.mkdir(path.join(root(), UPLOAD_DIR), { recursive: true });
  await fs.writeFile(path.join(root(), repoPath), bytes);
  return { src };
}

export async function listHistory(): Promise<HistoryEntry[]> {
  if (mode() === "github") {
    const commits = await gh<{ sha: string; commit: { message: string; author: { date: string; name: string } } }[]>(
      `/commits?sha=${BRANCH()}&path=src/content&per_page=40`
    );
    return commits.map((c) => {
      const first = c.commit.message.split("\n")[0];
      const admin = first.match(/^Admin: (.*) \(([^)]*)\)$/);
      return {
        id: c.sha,
        date: c.commit.author.date,
        message: admin ? admin[1] : "Website update by the developer",
        by: admin ? admin[2] : c.commit.author.name,
      };
    });
  }
  const ids = await fs.readdir(historyDir()).catch(() => [] as string[]);
  const entries = await Promise.all(
    ids.map(async (id) => {
      const meta = JSON.parse(await fs.readFile(path.join(historyDir(), id, "meta.json"), "utf8"));
      return { id, ...meta } as HistoryEntry;
    })
  );
  return entries.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 40);
}

// Put every content file back to how it was straight after the chosen save
export async function restore(id: string, label: string, by: string): Promise<void> {
  const message = `Admin: Went back to the version from ${label} (${by})`;
  if (mode() === "github") {
    if (!/^[0-9a-f]{40}$/.test(id)) throw new Error("Unknown version.");
    const items: TreeItem[] = [];
    for (const f of CONTENT_FILES) {
      const old = await ghReadFile(contentPath(f), id);
      if (old) items.push({ path: contentPath(f), mode: "100644", type: "blob", content: old.text });
    }
    await ghCommit(items, message);
    return;
  }
  if (!/^[\w-]+$/.test(id)) throw new Error("Unknown version.");
  const dir = path.join(historyDir(), id);
  for (const f of CONTENT_FILES) {
    await fs.copyFile(path.join(dir, `${f}.json`), path.join(root(), contentPath(f)));
  }
  await localSnapshot(message.replace(/^Admin: /, "").replace(/ \([^)]*\)$/, ""), by);
}
