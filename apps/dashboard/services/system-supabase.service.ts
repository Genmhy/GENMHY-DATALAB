import { supabase } from "@genmhy/database";

export async function getSystemHealthFromSupabase() {
  const { data, error } = await supabase
    .from("system_health")
    .select("*")
    .order("id");

  if (error) {
    throw error;
  }

  return data;
}
