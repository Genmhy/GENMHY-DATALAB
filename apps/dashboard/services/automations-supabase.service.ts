import { supabase } from "@genmhy/database";

export async function getAutomationsFromSupabase() {
  const { data, error } = await supabase
    .from("automation_runs")
    .select("*")
    .order("id", {
      ascending: true,
    });

  if (error) {
    throw error;
  }

  return (data ?? []).map((job) => ({
    id: job.id,
    name: job.job_name,
    status: job.status,
    executions: job.runs,
  }));
}
