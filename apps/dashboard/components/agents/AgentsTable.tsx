import { getAgentsFromSupabase } from "../../services/agents-supabase.service";

export async function AgentsTable() {
  const agents = await getAgentsFromSupabase();

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h3 className="mb-4 text-lg font-semibold">
        AI Agents
      </h3>

      <div className="space-y-3">
        {agents?.map((agent) => (
          <div
            key={agent.id}
            className="flex items-center justify-between rounded-lg border border-white/10 p-3"
          >
            <span>{agent.name}</span>

            <span>{agent.status}</span>

            <span>{agent.tasks} tasks</span>
          </div>
        ))}
      </div>
    </div>
  );
}
