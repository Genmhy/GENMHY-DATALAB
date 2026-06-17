export interface AutomationJob {
  id: string;
  name: string;
  status: "RUNNING" | "SUCCESS" | "FAILED";
  executions: number;
}
