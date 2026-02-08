"use server";

import { revalidatePath } from "next/cache";

import {
  createOpportunity as createDevOpportunity,
  deleteOpportunity as deleteDevOpportunity,
  updateOpportunity as updateDevOpportunity
} from "@/lib/devOpportunities";

export async function createOpportunity(formData: FormData) {
  const payload = {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    pay_min: parseNumber(formData.get("pay_min")),
    pay_max: parseNumber(formData.get("pay_max")),
    pay_type: String(formData.get("pay_type") ?? "hourly"),
    commitment_type: String(formData.get("commitment_type") ?? "hourly"),
    estimated_hours_min: parseNumber(formData.get("estimated_hours_min")),
    estimated_hours_max: parseNumber(formData.get("estimated_hours_max")),
    tags: parseTags(formData.get("tags")),
    highlight_tag: String(formData.get("highlight_tag") ?? "") || null,
    status: String(formData.get("status") ?? "active"),
    visibility: String(formData.get("visibility") ?? "public"),
    location: String(formData.get("location") ?? "") || null,
    role_type: String(formData.get("role_type") ?? "") || null,
    is_priority: formData.get("is_priority") === "on"
  };

  if (!payload.title || !payload.description) {
    return { error: "Title and description are required." };
  }

  await createDevOpportunity(payload);

  revalidatePath("/ops/opportunities");
  revalidatePath("/marketplace");
  return { success: true };
}

export async function updateOpportunity(
  opportunityId: string,
  formData: FormData
) {
  const payload = {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    pay_min: parseNumber(formData.get("pay_min")),
    pay_max: parseNumber(formData.get("pay_max")),
    pay_type: String(formData.get("pay_type") ?? "hourly"),
    commitment_type: String(formData.get("commitment_type") ?? "hourly"),
    estimated_hours_min: parseNumber(formData.get("estimated_hours_min")),
    estimated_hours_max: parseNumber(formData.get("estimated_hours_max")),
    tags: parseTags(formData.get("tags")),
    highlight_tag: String(formData.get("highlight_tag") ?? "") || null,
    status: String(formData.get("status") ?? "active"),
    visibility: String(formData.get("visibility") ?? "public"),
    location: String(formData.get("location") ?? "") || null,
    role_type: String(formData.get("role_type") ?? "") || null,
    is_priority: formData.get("is_priority") === "on"
  };

  if (!payload.title || !payload.description) {
    return { error: "Title and description are required." };
  }

  await updateDevOpportunity(opportunityId, payload);

  revalidatePath("/ops/opportunities");
  revalidatePath(`/opportunities/${opportunityId}`);
  revalidatePath("/marketplace");
  return { success: true };
}

export async function pauseOpportunity(opportunityId: string) {
  await updateDevOpportunity(opportunityId, { status: "paused" });
  revalidatePath("/ops/opportunities");
  revalidatePath("/marketplace");
  return { success: true };
}

export async function resumeOpportunity(opportunityId: string) {
  await updateDevOpportunity(opportunityId, { status: "active" });
  revalidatePath("/ops/opportunities");
  revalidatePath("/marketplace");
  return { success: true };
}

export async function deleteOpportunity(opportunityId: string) {
  await deleteDevOpportunity(opportunityId);
  revalidatePath("/ops/opportunities");
  revalidatePath("/marketplace");
  return { success: true };
}

function parseNumber(value: FormDataEntryValue | null) {
  if (!value) return null;
  const num = Number(value);
  return Number.isNaN(num) ? null : num;
}

function parseTags(value: FormDataEntryValue | null) {
  if (!value) return null;
  const raw = String(value)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  return raw.length ? raw : null;
}
