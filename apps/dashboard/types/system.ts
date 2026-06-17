export interface SystemHealth {
  id: string;
  service: string;
  status: "HEALTHY" | "WARNING" | "DOWN";
}
