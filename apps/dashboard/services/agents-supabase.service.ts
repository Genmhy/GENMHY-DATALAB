import { supabase } from "@genmhy/database";

export async function getAgentsFromSupabase() {
  const { data, error } = await supabase
    .from("agent_metrics")
    .select("*")
    .order("id", {
      ascending: true,
    });

  if (error) {
    throw error;
  }

  return (data ?? []).map((agent) => ({
    id: agent.id,
    name: agent.agent_name,
    status: agent.status,
    tasks: agent.tasks_completed,
    successRate: agent.success_rate,
    lastActivity: agent.last_activity,
  }));
}
