import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type DevRole = "talent" | "ops";

export type DevSession = {
  email: string;
  role: DevRole;
  userId: string;
};

export function getDevSession(): DevSession | null {
  const cookieStore = cookies();
  const email = cookieStore.get("verita_email")?.value;
  const role = cookieStore.get("verita_role")?.value as DevRole | undefined;
  const userId = cookieStore.get("verita_user_id")?.value;

  if (!email || !role || !userId) return null;
  if (role !== "talent" && role !== "ops") return null;
  return { email, role, userId };
}

export function requireDevSession() {
  const session = getDevSession();
  if (!session) {
    redirect("/dev/sign-in");
  }
  return session;
}
