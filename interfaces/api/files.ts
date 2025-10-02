import { CompanyData } from "./company";
import { UserData } from "./user";

export type FileData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  entity?: string;
  entityId?: string;
  name?: string;
  file?: string;
  deleted: boolean;
  isS3: boolean;
  s3Name?: string;
  isManualUpdated: boolean;
  usedForAi: boolean;
  comment?: string;
  worker?: string | UserData;
  customFields: Record<string, unknown>;
  seq?: number;
  pinned: boolean;
  isQr?: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export interface FilesSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
  timezone?: string;
}

export type FilesEndpointMap = {
  "GET /api/download/list": { method: "GET"; response: FileData[] };
  "GET /api/download/file-buffer/:id/:type": { method: "GET"; params: { id: string; type: string }; response: ArrayBuffer };
  "GET /api/download/file/:id": { method: "GET"; params: { id: string }; response: FileData | null };
  "GET /api/download/signed-url/:id/:type": { method: "GET"; params: { id: string; type: string }; response: string };
};
