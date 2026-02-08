import { promises as fs } from "fs";
import path from "path";

import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { filename: string } }
) {
  const safeName = path.basename(params.filename);
  const filePath = path.join(process.cwd(), "data", "dev-resumes", safeName);
  try {
    const file = await fs.readFile(filePath);
    const url = new URL(request.url);
    const download = url.searchParams.get("download") === "1";
    return new NextResponse(file, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": download
          ? `attachment; filename="${safeName}"`
          : "inline"
      }
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
