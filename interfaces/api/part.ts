import type { PaginatedResponse } from "../common/pagination";
import { CompanyData } from "./company";
import { UnitData } from "./unit";
import { WarehouseData } from "./warehouse";
import { UserData } from "./user";
import { FileData } from "./files";

export type PartData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  catalogNumber?: string;
  name?: string;
  stockQuantity: number;
  changeStockQuantity: number;
  updatedOn?: Date;
  updatedBy?: string | UserData;
  minimalQuantity?: number;
  unit?: string | UnitData;
  moveKind?: string;
  warehouseName?: string;
  warehouse?: string | WarehouseData;
  shelf?: string;
  fatherId?: string;
  fatherName?: string;
  expiration?: Date;
  image?: string | FileData;
  batchNumber?: string;
  customFields: Record<string, unknown>;
  seq?: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export interface PartsListQuery {
  time?: string;
  lastFetched?: string;
  limit?: string;
  skip?: string;
  sortColumn?: string;
  sortType?: "asc" | "desc";
}

export type PartsSearchBody = { search: Array<{ field: string; text: string }>; rowQuantity?: number; timezone?: string };

export type PartEndpointMap = {
  "GET /api/parts/count": { method: "GET"; response: { total: number } };
  "GET /api/parts": { method: "GET"; query?: PartsListQuery; response: PartData[] | PaginatedResponse<PartData> };
  "GET /api/parts/options": { method: "GET"; query?: { time?: string }; response: Pick<PartData, "_id" | "name" | "catalogNumber" | "stockQuantity">[] };
  "GET /api/parts/list-events": { method: "GET"; query?: { search?: string; page?: string }; response: Pick<PartData, "_id" | "name" | "catalogNumber" | "stockQuantity" | "changeStockQuantity" | "minimalQuantity" | "image">[] };
  "GET /api/parts/multiple": { method: "GET"; query?: { ids?: string }; response: PartData[] };
  "GET /api/parts/:id": { method: "GET"; params: { id: string }; response: PartData | null };
};
