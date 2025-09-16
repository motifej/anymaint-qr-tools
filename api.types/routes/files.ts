export interface FilesSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
  timezone?: string;
}

import type { FileData } from "../models";

export type FilesEndpointMap = {
  "POST /api/download": { method: "POST"; body: unknown; response: { file: FileData; ref: string } };
  "POST /api/download/upload-custom-files": { method: "POST"; body: unknown; response: { file: FileData; ref: string } };
  "POST /api/download/upload-company-files": { method: "POST"; body: unknown; response: { file: FileData; ref: string } };
  "POST /api/download/upload-task-images": { method: "POST"; body: unknown; response: FileData };
  "GET /api/download/list": { method: "GET"; response: FileData[] };
  "DELETE /api/download/:id": { method: "DELETE"; params: { id: string }; response: void };
  "PUT /api/download/:id": { method: "PUT"; params: { id: string }; body: Partial<FileData>; response: FileData };
  "POST /api/download/search": { method: "POST"; body: FilesSearchBody; response: FileData[] };
  "GET /api/download/file-buffer/:id/:type": { method: "GET"; params: { id: string; type: string }; response: ArrayBuffer };
  "GET /api/download/file/:id": { method: "GET"; params: { id: string }; response: FileData | null };
  "GET /api/download/signed-url/:id/:type": { method: "GET"; params: { id: string; type: string }; response: string };
};
