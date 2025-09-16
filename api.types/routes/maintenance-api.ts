export type MaintenanceApiEndpointMap = {
  "POST /api/v1/integration/maintenance/tools": { method: "POST"; body: { tools: string[] }; response: Array<{ tool: string; maintenances: string[] }> };
};
