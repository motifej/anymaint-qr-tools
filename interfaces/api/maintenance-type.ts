import type { PaginatedResponse } from "../common/pagination";
import { CompanyData } from "./company";

export type MaintenanceTypeData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name: string;
  period: number;
  grayLine: number;
  redLine: number;
  pmKind: string;
  customFields: Record<string, unknown>;
  seq?: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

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
};
