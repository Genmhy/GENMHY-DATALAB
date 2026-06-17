import { supabase } from "@genmhy/database";

export async function getMetricsFromSupabase() {
  const { data, error } = await supabase
    .from("metrics")
    .select("*")
    .limit(1)
    .single();

  if (error) {
    throw error;
  }

  return data;
}
