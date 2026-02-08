import { promises as fs } from "fs";
import path from "path";

import { deterministicUserIdFromEmail } from "@/lib/devIds";

export type DevProfile = {
  user_id: string;
  email: string;
  role: "talent" | "ops";
  full_name: string | null;
  resume_original_name: string | null;
  resume_filename: string | null;
  resume_uploaded_at: string | null;
  domain_skills: string[];
  region: string[];
  created_at: string;
  updated_at: string;
};

const dataPath = path.join(process.cwd(), "data", "dev-profiles.json");

async function ensureFile() {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  try {
    await fs.access(dataPath);
  } catch {
    await fs.writeFile(dataPath, JSON.stringify([]));
  }
}

async function readAll(): Promise<DevProfile[]> {
  await ensureFile();
  const raw = await fs.readFile(dataPath, "utf-8");
  const profiles = JSON.parse(raw) as DevProfile[];
  let changed = false;
  const normalized = profiles.map((profile) => {
    let next = profile;
    if (!next.user_id && next.email) {
      changed = true;
      next = {
        ...next,
        user_id: deterministicUserIdFromEmail(next.email)
      };
    }
    if (!("resume_filename" in next) && "resume_url" in next) {
      changed = true;
      const resumeFilename =
        typeof (next as { resume_url?: string }).resume_url === "string"
          ? (next as { resume_url?: string }).resume_url
          : null;
      next = {
        ...next,
        resume_original_name:
          typeof (next as { resume_url?: string }).resume_url === "string"
            ? (next as { resume_url?: string }).resume_url
            : null,
        resume_filename: resumeFilename ?? null
      };
    }
    if (!("resume_uploaded_at" in next)) {
      changed = true;
      next = { ...next, resume_uploaded_at: null };
    }
    if (!("resume_original_name" in next)) {
      changed = true;
      next = { ...next, resume_original_name: next.resume_filename ?? null };
    }
    if (!Array.isArray(next.domain_skills)) {
      changed = true;
      next = {
        ...next,
        domain_skills:
          typeof next.domain_skills === "string"
            ? next.domain_skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean)
            : []
      };
    }
    if (!Array.isArray(next.region)) {
      changed = true;
      next = {
        ...next,
        region: next.region
          ? [String(next.region).trim()].filter(Boolean)
          : []
      };
    }
    if (
      typeof next.resume_filename === "string" &&
      next.resume_filename.length > 0
    ) {
      const looksLikePdf = next.resume_filename.toLowerCase().endsWith(".pdf");
      const looksLikeUrl =
        next.resume_filename.startsWith("http") ||
        next.resume_filename.startsWith("www.");
      if (!looksLikePdf || looksLikeUrl) {
        changed = true;
        next = { ...next, resume_filename: null };
      }
    }
    return next;
  });
  if (changed) {
    await writeAll(normalized);
  }
  return normalized;
}

async function writeAll(profiles: DevProfile[]) {
  await ensureFile();
  await fs.writeFile(dataPath, JSON.stringify(profiles, null, 2));
}

export async function getProfileByEmail(email: string) {
  const profiles = await readAll();
  return profiles.find((profile) => profile.email === email) ?? null;
}

export async function getProfileByUserId(userId: string) {
  const profiles = await readAll();
  return profiles.find((profile) => profile.user_id === userId) ?? null;
}

export async function upsertProfile(profile: DevProfile) {
  const profiles = await readAll();
  const index = profiles.findIndex((item) => item.email === profile.email);
  if (index >= 0) {
    profiles[index] = { ...profiles[index], ...profile };
  } else {
    profiles.push(profile);
  }
  await writeAll(profiles);
  return profile;
}

export async function updateProfile(
  email: string,
  patch: Partial<DevProfile>
) {
  const profiles = await readAll();
  const index = profiles.findIndex((item) => item.email === email);
  const now = new Date().toISOString();

  if (index >= 0) {
    const next = {
      ...profiles[index],
      ...patch,
      updated_at: now
    };
    profiles[index] = next;
    await writeAll(profiles);
    return next;
  }

  const created: DevProfile = {
    user_id: patch.user_id ?? "",
    email,
    role: (patch.role ?? "talent") as "talent" | "ops",
    full_name: patch.full_name ?? null,
    resume_original_name: patch.resume_original_name ?? null,
    resume_filename: patch.resume_filename ?? null,
    resume_uploaded_at: patch.resume_uploaded_at ?? null,
    domain_skills: patch.domain_skills ?? [],
    region: patch.region ?? [],
    created_at: now,
    updated_at: now
  };
  profiles.push(created);
  await writeAll(profiles);
  return created;
}

export async function listProfiles() {
  return readAll();
}
