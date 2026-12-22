import { randomUUID } from "node:crypto";
import { authorizeAdmin } from "@/lib/supabase-admin";

const IMAGE_TYPES: Record<string, string> = {
  "image/avif": "avif",
  "image/gif": "gif",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { error: "The upload request must use multipart form data." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return Response.json({ error: "Choose an image to upload." }, { status: 400 });
  }

  const extension = IMAGE_TYPES[file.type];
  if (!extension) {
    return Response.json(
      { error: "Upload a JPG, PNG, WebP, GIF, or AVIF image." },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > 5 * 1024 * 1024) {
    return Response.json(
      { error: "Images must be between 1 byte and 5 MB." },
      { status: 400 }
    );
  }

  const path = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${extension}`;
  const { data, error } = await access.client.storage
    .from("site-media")
    .upload(path, Buffer.from(await file.arrayBuffer()), {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return Response.json(
      { error: "Could not upload the image. Check the Supabase media bucket setup." },
      { status: 500 }
    );
  }

  const { data: publicUrl } = access.client.storage
    .from("site-media")
    .getPublicUrl(data.path);

  return Response.json({ url: publicUrl.publicUrl });
}
