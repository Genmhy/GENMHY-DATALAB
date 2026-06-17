import { supabase } from "@genmhy/database";

export async function getAgentsFromSupabase() {
  const { data, error } = await supabase
    .from("agents")
    .select("*")
    .order("id");

  if (error) {
    throw error;
  }

  return data;
}
