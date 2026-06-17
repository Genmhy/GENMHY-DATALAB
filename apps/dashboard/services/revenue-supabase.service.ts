import { supabase } from "@genmhy/database";

export async function getRevenueFromSupabase() {
  const { data, error } = await supabase
    .from("revenue")
    .select("*");

  if (error) {
    throw error;
  }

  return data ?? [];
}
