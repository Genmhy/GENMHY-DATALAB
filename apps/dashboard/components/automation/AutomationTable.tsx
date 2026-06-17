import { getAutomationsFromSupabase } from "../../services/automations-supabase.service";

export async function AutomationTable() {
  const jobs = await getAutomationsFromSupabase();

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h3 className="mb-4 text-lg font-semibold">
        Automation Jobs
      </h3>

      <div className="space-y-3">
        {jobs?.map((job) => (
          <div
            key={job.id}
            className="flex items-center justify-between rounded-lg border border-white/10 p-3"
          >
            <span>{job.name}</span>

            <span>{job.status}</span>

            <span>{job.executions} runs</span>
          </div>
        ))}
      </div>
    </div>
  );
}
