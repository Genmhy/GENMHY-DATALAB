import { supabase } from "@genmhy/database";

export async function getAutomationsFromSupabase() {
  const { data, error } = await supabase
    .from("automations")
    .select("*")
    .order("id");

  if (error) {
    throw error;
  }

  return data;
}
