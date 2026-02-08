"use server";

import { revalidatePath } from "next/cache";
import { promises as fs } from "fs";
import path from "path";

import { requireDevSession } from "@/lib/devSession";
import { getProfileByEmail, updateProfile } from "@/lib/devProfiles";

export async function saveDevProfile(formData: FormData) {
  if (!(formData instanceof FormData)) {
    return { error: "Invalid form submission." };
  }

  const session = requireDevSession();
  const fullName = String(formData.get("full_name") ?? "").trim() || null;
  const file = formData.get("resume_file");
  const current = await getProfileByEmail(session.email);
  let resumeFilename = current?.resume_filename ?? null;
  let resumeUploadedAt = current?.resume_uploaded_at ?? null;
  let resumeOriginalName = current?.resume_original_name ?? null;
  if (file instanceof File && file.size > 0) {
    if (file.type !== "application/pdf") {
      return { error: "Only PDF resumes are allowed." };
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const dir = path.join(process.cwd(), "data", "dev-resumes");
    await fs.mkdir(dir, { recursive: true });
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filename = `${session.userId}-${Date.now()}-${safeName}`;
    await fs.writeFile(path.join(dir, filename), buffer);
    resumeFilename = filename;
    resumeUploadedAt = new Date().toISOString();
    resumeOriginalName = file.name;
  }
  const skills = formData
    .getAll("domain_skills")
    .map((value) => String(value).trim())
    .filter(Boolean);
  const region = formData
    .getAll("region")
    .map((value) => String(value).trim())
    .filter(Boolean);

  await updateProfile(session.email, {
    user_id: session.userId,
    full_name: fullName,
    resume_original_name: resumeOriginalName,
    resume_filename: resumeFilename,
    resume_uploaded_at: resumeUploadedAt,
    region,
    domain_skills: skills,
    role: session.role
  });

  revalidatePath("/profile");
  return { success: true };
}
