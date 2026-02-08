import { promises as fs } from "fs";
import path from "path";

export type DevApplicationStatus =
  | "applied"
  | "under_review"
  | "interview"
  | "accepted"
  | "rejected";

export type DevApplication = {
  id: string;
  user_id: string;
  opportunity_id: string;
  status: DevApplicationStatus;
  created_at: string;
  updated_at: string;
};

const dataPath = path.join(process.cwd(), "data", "dev-applications.json");

async function ensureFile() {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  try {
    await fs.access(dataPath);
  } catch {
    await fs.writeFile(dataPath, JSON.stringify([]));
  }
}

async function readAll(): Promise<DevApplication[]> {
  await ensureFile();
  const raw = await fs.readFile(dataPath, "utf-8");
  return JSON.parse(raw) as DevApplication[];
}

async function writeAll(applications: DevApplication[]) {
  await ensureFile();
  await fs.writeFile(dataPath, JSON.stringify(applications, null, 2));
}

export async function listApplications() {
  return readAll();
}

export async function listApplicationsByUser(userId: string) {
  const all = await readAll();
  return all.filter((application) => application.user_id === userId);
}

export async function listApplicationsByOpportunity(opportunityId: string) {
  const all = await readAll();
  return all.filter(
    (application) => application.opportunity_id === opportunityId
  );
}

export async function getApplicationByUserAndOpportunity(
  userId: string,
  opportunityId: string
) {
  const all = await readAll();
  return (
    all.find(
      (application) =>
        application.user_id === userId &&
        application.opportunity_id === opportunityId
    ) ?? null
  );
}

export async function createApplication(
  payload: Omit<DevApplication, "created_at" | "updated_at">
) {
  const now = new Date().toISOString();
  const next: DevApplication = {
    ...payload,
    created_at: now,
    updated_at: now
  };
  const all = await readAll();
  all.push(next);
  await writeAll(all);
  return next;
}

export async function updateApplicationStatus(
  id: string,
  status: DevApplicationStatus
) {
  const all = await readAll();
  const index = all.findIndex((application) => application.id === id);
  if (index === -1) return null;
  const updated = {
    ...all[index],
    status,
    updated_at: new Date().toISOString()
  };
  all[index] = updated;
  await writeAll(all);
  return updated;
}
