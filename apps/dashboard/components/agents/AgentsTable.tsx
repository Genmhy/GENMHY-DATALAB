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
            className="rounded-lg border border-white/10 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">
                {agent.name}
              </span>

              <span>
                {agent.status}
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between text-sm text-zinc-400">
              <span>
                {agent.tasks} tasks
              </span>

              <span>
                {agent.successRate}% success
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
