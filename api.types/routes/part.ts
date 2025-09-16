import type { PartData, FileData } from "../models";
import type { PaginatedResponse } from "../common/pagination";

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
  "POST /api/parts/check-catalog-numbers": { method: "POST"; body: { catalogNumbers: string[] }; response: { exists: string[]; notExists: string[] } };
  "POST /api/parts/create-multiple": { method: "POST"; body: Partial<PartData>[]; response: PartData[] };
  "POST /api/parts": { method: "POST"; body: Partial<PartData>; response: PartData };
  "POST /api/parts/duplicate": { method: "POST"; body: { ids: string[] }; response: PartData[] };
  "PUT /api/parts/:id": { method: "PUT"; params: { id: string }; body: Partial<PartData>; response: PartData };
  "DELETE /api/parts/:id": { method: "DELETE"; params: { id: string }; response: void };
  "POST /api/parts/search": { method: "POST"; body: PartsSearchBody; response: PartData[] };
  "POST /api/parts/:id/uploadPicture": { method: "POST"; params: { id: string }; body: FormData; response: FileData };
  "PATCH /api/parts/import-add-big-parts": { method: "PATCH"; body: FormData; response: { success: boolean } };
  "PATCH /api/parts/import-big-parts": { method: "PATCH"; body: FormData; response: { success: boolean } };
};
