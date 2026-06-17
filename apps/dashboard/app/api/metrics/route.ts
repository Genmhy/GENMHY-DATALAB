import { getMetricsFromSupabase } from "../../../services/dashboard-supabase.service";

export async function GET() {
  try {
    const metrics = await getMetricsFromSupabase();

    return Response.json(metrics);
  } catch (error) {
    return Response.json(
      {
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}
