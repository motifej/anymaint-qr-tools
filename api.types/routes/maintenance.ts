import type { MaintenanceData, ToolData, MeasurementData, FileData, PartData } from "../models";
import type { PaginatedResponse } from "../common/pagination";

export interface MaintenanceListQuery { show?: string; company?: string; limit?: string; skip?: string }

export interface MaintenanceSearchBody { search: Array<{ field: string; text: string }>; rowQuantity?: number }

export type MaintenanceEndpointMap = {
  "GET /api/maintenances/init": { method: "GET"; response: { tools: ToolData[]; types: string[] } };
  "GET /api/maintenances/types": { method: "GET"; response: string[] };
  "GET /api/maintenances/types/:id_num": { method: "GET"; params: { id_num: string }; response: MaintenanceData[] };
  "GET /api/maintenances": { method: "GET"; query?: MaintenanceListQuery; response: MaintenanceData[] | PaginatedResponse<MaintenanceData> };
  "GET /api/maintenances/:id": { method: "GET"; params: { id: string }; response: MaintenanceData | null };
  "POST /api/maintenances": { method: "POST"; body: Partial<MaintenanceData>; response: MaintenanceData };
  "POST /api/maintenances/search": { method: "POST"; body: MaintenanceSearchBody; response: Partial<MaintenanceData>[] };
  "PATCH /api/maintenances/import-maintenance": { method: "PATCH"; body: unknown; response: { success: boolean } };
  "PATCH /api/maintenances/import-add-maintenance": { method: "PATCH"; body: unknown; response: { success: boolean } };
  "PUT /api/maintenances/:id": { method: "PUT"; params: { id: string }; body: Partial<MaintenanceData>; response: MaintenanceData };
  "DELETE /api/maintenances/:id": { method: "DELETE"; params: { id: string }; response: void };
  "POST /api/maintenances/upload": { method: "POST"; body: unknown; response: FileData };
  "POST /api/maintenances/upload-procedure/:id": { method: "POST"; params: { id: string }; body: unknown; response: FileData };
  "POST /api/maintenances/sync-maintenance": { method: "POST"; body: { tool: string }; response: { success: boolean } };
  "POST /api/maintenances/task-transaction/:id": { method: "POST"; params: { id: string }; body: { part: string; qty: number }; response: PartData };
  "POST /api/maintenances/measurements/:id": { method: "POST"; params: { id: string }; body: { measurements: string[] }; response: MeasurementData[] };
  "POST /api/maintenances/checklist-items/:id": { method: "POST"; params: { id: string }; body: { checklistItems: string[] }; response: string[] };
};
