import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ redirectTo: "/dev/sign-in" });
  response.cookies.set("verita_email", "", { path: "/", maxAge: 0 });
  response.cookies.set("verita_role", "", { path: "/", maxAge: 0 });
  response.cookies.set("verita_user_id", "", { path: "/", maxAge: 0 });
  return response;
}
