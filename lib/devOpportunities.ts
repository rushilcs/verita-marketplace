import { promises as fs } from "fs";
import path from "path";

import { mockOpportunities } from "@/lib/mockData";

export type DevOpportunity = {
  id: string;
  title: string;
  description: string;
  pay_min: number | null;
  pay_max: number | null;
  pay_type: "hourly" | "fixed";
  commitment_type: "hourly" | "contract" | "project";
  estimated_hours_min: number | null;
  estimated_hours_max: number | null;
  tags: string[] | null;
  highlight_tag: string | null;
  status: "active" | "paused" | "closed";
  visibility: "public" | "limited";
  location: string | null;
  role_type: string | null;
  is_priority?: boolean;
  created_at: string;
};

const dataPath = path.join(process.cwd(), "data", "dev-opportunities.json");

async function ensureFile() {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  try {
    await fs.access(dataPath);
  } catch {
    await fs.writeFile(dataPath, JSON.stringify([]));
  }
}

async function readAll(): Promise<DevOpportunity[]> {
  await ensureFile();
  const raw = await fs.readFile(dataPath, "utf-8");
  const parsed = JSON.parse(raw) as DevOpportunity[];
  if (parsed.length === 0) {
    await writeAll(mockOpportunities);
    return mockOpportunities;
  }
  const normalized = parsed.map((item) => ({
    ...item,
    is_priority: Boolean(item.is_priority)
  }));
  const existingIds = new Set(normalized.map((item) => item.id));
  const missing = mockOpportunities.filter(
    (item) => !existingIds.has(item.id)
  );
  if (missing.length > 0) {
    const merged = [...normalized, ...missing];
    const withDates = spreadCreatedAtIfFlat(merged);
    await writeAll(withDates);
    return withDates;
  }
  const withDates = spreadCreatedAtIfFlat(normalized);
  if (withDates !== normalized) {
    await writeAll(withDates);
  }
  return withDates;
}

async function writeAll(opportunities: DevOpportunity[]) {
  await ensureFile();
  await fs.writeFile(dataPath, JSON.stringify(opportunities, null, 2));
}

function spreadCreatedAtIfFlat(opportunities: DevOpportunity[]) {
  if (opportunities.length < 2) return opportunities;
  const timestamps = opportunities.map((item) =>
    Number.isFinite(new Date(item.created_at).getTime())
      ? new Date(item.created_at).getTime()
      : 0
  );
  const min = Math.min(...timestamps);
  const max = Math.max(...timestamps);
  if (max - min > 1000 * 60 * 60) {
    return opportunities;
  }
  const now = Date.now();
  return opportunities.map((item, index) => ({
    ...item,
    created_at: new Date(now - index * 1000 * 60 * 60 * 6).toISOString()
  }));
}

export async function listOpportunities() {
  return readAll();
}

export async function getOpportunityById(id: string) {
  const all = await readAll();
  return all.find((opportunity) => opportunity.id === id) ?? null;
}

export async function createOpportunity(
  payload: Omit<DevOpportunity, "id" | "created_at">
) {
  const all = await readAll();
  const id = `opp-${Math.random().toString(36).slice(2, 10)}`;
  const next: DevOpportunity = {
    ...payload,
    id,
    created_at: new Date().toISOString()
  };
  all.unshift(next);
  await writeAll(all);
  return next;
}

export async function updateOpportunity(
  id: string,
  patch: Partial<DevOpportunity>
) {
  const all = await readAll();
  const index = all.findIndex((opportunity) => opportunity.id === id);
  if (index === -1) return null;
  const next = { ...all[index], ...patch };
  all[index] = next;
  await writeAll(all);
  return next;
}

export async function deleteOpportunity(id: string) {
  const all = await readAll();
  const next = all.filter((opportunity) => opportunity.id !== id);
  await writeAll(next);
  return true;
}
