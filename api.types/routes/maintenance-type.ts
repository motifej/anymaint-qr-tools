import type { MaintenanceTypeData } from "../models";
import type { PaginatedResponse } from "../common/pagination";

export interface MaintenanceTypeListQuery {
  show?: string;
  company?: string;
  limit?: string;
  skip?: string;
  sortColumn?: string;
  sortType?: "asc" | "desc";
}

export interface MaintenanceTypeSearchBody { search: Array<{ field: string; text: string }>; rowQuantity?: number }

export type MaintenanceTypeEndpointMap = {
  "GET /api/maintenance-types": { method: "GET"; query?: MaintenanceTypeListQuery; response: MaintenanceTypeData[] | PaginatedResponse<MaintenanceTypeData> };
  "GET /api/maintenance-types/maintenaces": { method: "GET"; response: MaintenanceTypeData[] };
  "POST /api/maintenance-types": { method: "POST"; body: Partial<MaintenanceTypeData>; response: MaintenanceTypeData };
  "POST /api/maintenance-types/search": { method: "POST"; body: MaintenanceTypeSearchBody; response: Partial<MaintenanceTypeData>[] };
  "PUT /api/maintenance-types/:id": { method: "PUT"; params: { id: string }; body: Partial<MaintenanceTypeData>; response: MaintenanceTypeData };
  "DELETE /api/maintenance-types/:id": { method: "DELETE"; params: { id: string }; response: void };
};
