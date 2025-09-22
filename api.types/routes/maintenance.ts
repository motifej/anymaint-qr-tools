import type { MaintenanceData, ToolData } from "../models";
import type { PaginatedResponse } from "../common/pagination";

export interface MaintenanceListQuery { show?: string; company?: string; limit?: string; skip?: string }

export interface MaintenanceSearchBody { search: Array<{ field: string; text: string }>; rowQuantity?: number }

export type MaintenanceEndpointMap = {
  "GET /api/maintenance/init": { method: "GET"; response: { tools: ToolData[]; types: string[] } };
  "GET /api/maintenance/types": { method: "GET"; response: string[] };
  "GET /api/maintenance/types/:id_num": { method: "GET"; params: { id_num: string }; response: MaintenanceData[] };
  "GET /api/maintenance": { method: "GET"; query?: MaintenanceListQuery; response: MaintenanceData[] | PaginatedResponse<MaintenanceData> };
  "GET /api/maintenance/:id": { method: "GET"; params: { id: string }; response: MaintenanceData | null };
};
