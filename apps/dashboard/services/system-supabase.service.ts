import { supabase } from "@genmhy/database";

export async function getSystemHealthFromSupabase() {
  const { data, error } = await supabase
    .from("system_status")
    .select("*")
    .order("id", {
      ascending: true,
    });

  if (error) {
    throw error;
  }

  return (data ?? []).map((service) => ({
    id: service.id,
    service: service.service_name,
    status: service.status,
    responseTime: service.response_time,
  }));
}
