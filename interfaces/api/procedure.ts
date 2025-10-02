import { CompanyData } from "./company";
import { UserData } from "./user";
import { ChecklistItemData } from "./checklist-item";

export type ProcedureData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name?: string;
  kind?: string;
  tasks: Array<{
    checklistItem?: string | ChecklistItemData;
    sequence?: number | null;
    addedBy?: string | UserData;
  }>;
  customFields: Record<string, unknown>;
  isDeleted: boolean;
  seq?: number;
  createdBy?: string | UserData;
  updatedBy?: string | UserData;
  url?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type ProcedureDetailItem = Pick<ProcedureData, "_id" | "company" | "name" | "kind" | "tasks" | "id_num" | "customFields" | "isDeleted" | "updatedAt"> & {
  createdBy: { _id: string; id_num?: number; firstName?: string; lastName?: string; username?: string } | null;
  checklistItems?: Partial<ChecklistItemData> | null;
};

export type ProcedureEndpointMap = {
  "GET /api/procedures": { method: "GET"; response: ProcedureData[] };
  "GET /api/procedures/options": { method: "GET"; response: Pick<ProcedureData, "_id" | "name" | "id_num">[] };
  "GET /api/procedures/procedures-detail-list": { method: "GET"; response: ProcedureDetailItem[] };
};
