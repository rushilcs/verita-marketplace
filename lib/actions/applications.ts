"use server";

import { revalidatePath } from "next/cache";

import { requireDevSession } from "@/lib/devSession";
import { getProfileByEmail } from "@/lib/devProfiles";
import {
  createApplication,
  listApplications,
  getApplicationByUserAndOpportunity,
  updateApplicationStatus as updateDevApplicationStatus
} from "@/lib/devApplications";
import { getOpportunityById } from "@/lib/devOpportunities";

export async function applyToOpportunity(opportunityId: string) {
  const session = requireDevSession();
  const profile = await getProfileByEmail(session.email);

  if (!profile) {
    return { error: "Profile not found. Please update your profile." };
  }

  if (profile?.role === "ops") {
    return { error: "Ops cannot apply to opportunities." };
  }

  if (!profile?.resume_filename) {
    return { error: "Resume required." };
  }

  const opportunity = await getOpportunityById(opportunityId);

  if (!opportunity || opportunity.status !== "active") {
    return { error: "This opportunity is no longer accepting applications." };
  }

  const existing = await getApplicationByUserAndOpportunity(
    session.userId,
    opportunityId
  );

  if (existing) {
    if (existing.status === "rejected") {
      await updateDevApplicationStatus(existing.id, "applied");
    } else {
      return { error: "You already applied to this opportunity." };
    }
  } else {
    await createApplication({
      id: `app-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      user_id: session.userId,
      opportunity_id: opportunityId,
      status: "applied"
    });
  }

  revalidatePath(`/opportunities/${opportunityId}`);
  revalidatePath("/applications");
  return { success: true };
}

export async function updateApplicationStatus(
  applicationId: string,
  nextStatus: "under_review" | "interview" | "accepted" | "rejected"
) {
  const all = await listApplications();
  const current = all.find((application) => application.id === applicationId);

  if (!current) {
    return { error: "Application not found." };
  }

  const allowedTransitions: Record<string, string[]> = {
    applied: ["under_review"],
    under_review: ["interview"],
    interview: ["accepted", "rejected"]
  };

  const allowed = allowedTransitions[current.status] ?? [];
  if (!allowed.includes(nextStatus)) {
    return { error: "Invalid status transition." };
  }

  await updateDevApplicationStatus(applicationId, nextStatus);

  revalidatePath("/ops/opportunities");
  revalidatePath("/applications");
  return { success: true };
}
