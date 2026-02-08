import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function getUser() {
  const supabase = getSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  return user;
}

export async function getProfile(userId: string) {
  const supabase = getSupabaseServerClient();
  const { data } = await supabase
    .from("profiles")
    .select("id,role,email,full_name,resume_url")
    .eq("id", userId)
    .single();
  return data;
}
