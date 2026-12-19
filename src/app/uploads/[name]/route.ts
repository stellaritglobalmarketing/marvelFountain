import { readUpload, UPLOAD_NAME_RE, UPLOAD_TYPES } from "@/lib/uploads";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  // Strict name check — only files the upload route created, no path tricks
  if (!UPLOAD_NAME_RE.test(name)) return new Response("Not found", { status: 404 });

  const data = await readUpload(name);
  if (!data) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": UPLOAD_TYPES[name.split(".").pop()!],
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
