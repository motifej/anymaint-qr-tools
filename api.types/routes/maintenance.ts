import type { MaintenanceData, ToolData } from "../models";
import type { PaginatedResponse } from "../common/pagination";

export interface MaintenanceListQuery { show?: string; company?: string; limit?: string; skip?: string }

export interface MaintenanceSearchBody { search: Array<{ field: string; text: string }>; rowQuantity?: number }

export type MaintenanceEndpointMap = {
  "GET /api/maintenances/init": { method: "GET"; response: { tools: ToolData[]; types: string[] } };
  "GET /api/maintenances/types": { method: "GET"; response: string[] };
  "GET /api/maintenances/types/:id_num": { method: "GET"; params: { id_num: string }; response: MaintenanceData[] };
  "GET /api/maintenances": { method: "GET"; query?: MaintenanceListQuery; response: MaintenanceData[] | PaginatedResponse<MaintenanceData> };
  "GET /api/maintenances/:id": { method: "GET"; params: { id: string }; response: MaintenanceData | null };
};
