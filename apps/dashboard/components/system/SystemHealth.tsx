import { getSystemHealthFromSupabase } from "../../services/system-supabase.service";

export async function SystemHealth() {
  const services =
    await getSystemHealthFromSupabase();

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h3 className="mb-4 text-lg font-semibold">
        System Health
      </h3>

      <div className="space-y-3">
        {services?.map((service) => (
          <div
            key={service.id}
            className="rounded-lg border border-white/10 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">
                {service.service}
              </span>

              <span>
                {service.status}
              </span>
            </div>

            <div className="mt-2 text-sm text-zinc-400">
              {service.responseTime} ms
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
