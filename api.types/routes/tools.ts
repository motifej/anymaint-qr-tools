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
  "POST /api/tools/rotate-image/:id": { method: "POST"; params: ToolIdParams; response: void };
  "POST /api/tools/choose-picture/:id": { method: "POST"; params: ToolIdParams; body: ChoosePictureBody; response: { image: string } };
  "POST /api/tools": { method: "POST"; body: ToolData; response: ToolData };
  "POST /api/tools/create-sub-system-from-tool": { method: "POST"; body: { tool: string; subSystemTool: string; url?: string }; response: ToolData };
  "POST /api/tools/upload-random-picture": { method: "POST"; body: UploadPictureBody; response: FileData };
  "POST /api/tools/search": { method: "POST"; body: SearchBody; response: ToolData[] };
  "POST /api/tools/update-multiple": { method: "POST"; body: UpdateMultipleBody; response: ToolData[] };
  "POST /api/tools/update-tool-drag": { method: "POST"; body: UpdateToolDragBody; response: ToolData[] };
  "POST /api/tools/:id": { method: "POST"; params: ToolIdParams; body: UploadPictureBody; response: ToolData };
  "PUT /api/tools/:id": { method: "PUT"; params: ToolIdParams; body: Partial<ToolData>; response: ToolData };
  "PATCH /api/tools/import-big-tools": { method: "PATCH"; body: ImportMultipartBody; response: { success: boolean } };
  "PATCH /api/tools/import-add-big-tools": { method: "PATCH"; body: ImportMultipartBody; response: { success: boolean } };
  "PATCH /api/tools/import-drawing-tools-big-file": { method: "PATCH"; body: ImportMultipartBody; response: { success: boolean } };
  "DELETE /api/tools/:id": { method: "DELETE"; params: ToolIdParams; response: ToolData };
  "GET /api/tools/files-count/:id": { method: "GET"; params: ToolIdParams; response: { files: number } };
  "GET /api/tools/files/:id/:page/:limit": { method: "GET"; params: ToolFileListParams; response: Array<Pick<FileData, "_id" | "name" | "file" | "createdAt" | "updatedAt">> };
  "GET /api/tools/parts/:id": { method: "GET"; params: ToolIdNumParams; response: PartData[] };
};
