import { NextResponse } from "next/server";

import { deterministicUserIdFromEmail } from "@/lib/devIds";
import { getProfileByEmail, updateProfile, upsertProfile } from "@/lib/devProfiles";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let email: string | undefined;
  let role: string | undefined;

  if (contentType.includes("application/json")) {
    const body = (await request.json()) as { email?: string; role?: string };
    email = body.email;
    role = body.role;
  } else {
    const form = await request.formData();
    email = String(form.get("email") ?? "");
    role = String(form.get("role") ?? "");
  }

  const normalizedEmail = email?.trim().toLowerCase();
  const normalizedRole = role === "ops" ? "ops" : "talent";

  if (!normalizedEmail) {
    return NextResponse.json({ error: "Email required." }, { status: 400 });
  }

  const userId = deterministicUserIdFromEmail(normalizedEmail);
  const existing = await getProfileByEmail(email);
  if (existing) {
    await updateProfile(normalizedEmail, { role: normalizedRole, user_id: userId });
  } else {
    const now = new Date().toISOString();
    await upsertProfile({
      user_id: userId,
      email: normalizedEmail,
      role: normalizedRole,
      full_name: null,
      resume_filename: null,
      domain_skills: [],
      region: [],
      created_at: now,
      updated_at: now
    });
  }

  const redirectTo =
    normalizedRole === "ops" ? "/ops/opportunities" : "/marketplace";
  const response = contentType.includes("application/json")
    ? NextResponse.json({ redirectTo })
    : NextResponse.redirect(new URL(redirectTo, request.url));

  response.cookies.set("verita_email", normalizedEmail, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
  response.cookies.set("verita_role", normalizedRole, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
  response.cookies.set("verita_user_id", userId, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
  return response;
}
