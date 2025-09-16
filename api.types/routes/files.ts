export interface FilesSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
  timezone?: string;
}

import type { FileData } from "../models";

export type FilesEndpointMap = {
  "GET /api/download/list": { method: "GET"; response: FileData[] };
  "GET /api/download/file-buffer/:id/:type": { method: "GET"; params: { id: string; type: string }; response: ArrayBuffer };
  "GET /api/download/file/:id": { method: "GET"; params: { id: string }; response: FileData | null };
  "GET /api/download/signed-url/:id/:type": { method: "GET"; params: { id: string; type: string }; response: string };
};
