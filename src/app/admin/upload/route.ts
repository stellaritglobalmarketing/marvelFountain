import { randomUUID } from "node:crypto";
import { getAdminId } from "@/lib/auth";
import { MAX_UPLOAD_BYTES, saveUpload, UPLOAD_TYPES } from "@/lib/uploads";

export async function POST(request: Request) {
  if (!(await getAdminId())) return Response.json({ error: "Not signed in" }, { status: 401 });

  const file = (await request.formData()).get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file received" }, { status: 400 });

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!UPLOAD_TYPES[ext]) return Response.json({ error: "Use a JPG, PNG, WEBP, GIF or MP4 file" }, { status: 400 });
  if (file.size === 0) return Response.json({ error: "This file is empty" }, { status: 400 });
  if (file.size > MAX_UPLOAD_BYTES) return Response.json({ error: "File is larger than 25 MB" }, { status: 400 });

  const name = `${randomUUID()}.${ext}`;
  try {
    await saveUpload(name, Buffer.from(await file.arrayBuffer()));
  } catch (e) {
    console.error("upload failed", e);
    return Response.json({ error: "Sorry, the file could not be saved. Please try again." }, { status: 500 });
  }
  return Response.json({ url: `/uploads/${name}` });
}
