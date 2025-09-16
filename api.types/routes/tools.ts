import type { ToolData } from "../models";
import type { FileData } from "../models/file";
import type { PartData } from "../models/part";
import type { PaginatedResponse, PaginationQuery } from "../common/pagination";
import type { SortingQuery } from "../common/sorting";
import type { DeletedQuery, LastFetchedQuery, PagePaginationQuery } from "../common/filters";

export type ToolListQuery = SortingQuery & DeletedQuery & LastFetchedQuery & PaginationQuery;

export type ToolPaginatedQuery = SortingQuery & DeletedQuery & LastFetchedQuery & PagePaginationQuery;

export interface ToolIdParams { id: string; }
export interface ToolIdNumParams { id: string; }
export interface ToolFileListParams { id: string; page: string; limit: string; }

export interface ChoosePictureBody { url: string; }
export interface UpdateMultipleBody { tools: ToolData[]; }
export interface UpdateToolDragBody {
  group?: string;
  tools: Array<{ tool: string; group?: string; isPointer?: boolean; url?: string }>;
}
export type UploadPictureBody = object;
export type ImportMultipartBody = object;
export interface SearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
}

export type ToolEndpointMap = {
  "GET /api/tools": { method: "GET"; query?: ToolListQuery; response: ToolData[] | PaginatedResponse<ToolData> };
  "GET /api/tools/paginated": { method: "GET"; query?: ToolPaginatedQuery; response: { items: ToolData[]; total: number } };
  "GET /api/tools/:id": { method: "GET"; params: ToolIdParams; response: ToolData | null };
  "GET /api/tools/files-count/:id": { method: "GET"; params: ToolIdParams; response: { files: number } };
  "GET /api/tools/files/:id/:page/:limit": { method: "GET"; params: ToolFileListParams; response: Array<Pick<FileData, "_id" | "name" | "file" | "createdAt" | "updatedAt">> };
  "GET /api/tools/parts/:id": { method: "GET"; params: ToolIdNumParams; response: PartData[] };
};
