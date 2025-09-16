import type { ProcedureData } from "../models/procedure";
import type { ChecklistItemData } from "../models/checklist-item";

export type ProcedureDetailItem = Pick<ProcedureData, "_id" | "company" | "name" | "kind" | "tasks" | "id_num" | "customFields" | "isDeleted" | "updatedAt"> & {
  createdBy: { _id: string; id_num?: number; firstName?: string; lastName?: string; username?: string } | null;
  checklistItems?: Partial<ChecklistItemData> | null;
};

export type ProcedureEndpointMap = {
  "GET /api/procedures": { method: "GET"; response: ProcedureData[] };
  "GET /api/procedures/options": { method: "GET"; response: Pick<ProcedureData, "_id" | "name" | "id_num">[] };
  "GET /api/procedures/procedures-detail-list": { method: "GET"; response: ProcedureDetailItem[] };
};
