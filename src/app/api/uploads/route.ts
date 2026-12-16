import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB per image

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData
      .getAll("files")
      .filter(
        (entry): entry is File => entry instanceof File && entry.size > 0,
      );

    if (files.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one image from your gallery." },
        { status: 400 },
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const urls: string[] = [];

    for (const file of files) {
      if (!ALLOWED_TYPES.has(file.type)) {
        return NextResponse.json(
          {
            error: `Unsupported file type for "${file.name}". Use JPG, PNG, WebP, or GIF.`,
          },
          { status: 400 },
        );
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { error: `"${file.name}" exceeds the 5MB limit.` },
          { status: 400 },
        );
      }

      const ext =
        path.extname(file.name).toLowerCase() ||
        (file.type === "image/png"
          ? ".png"
          : file.type === "image/webp"
            ? ".webp"
            : ".jpg");

      const safeName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(path.join(uploadDir, safeName), buffer);
      urls.push(`/uploads/${safeName}`);
    }

    return NextResponse.json({ urls }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to upload gallery images";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
