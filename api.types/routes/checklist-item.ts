import type { ChecklistItemData } from "../models";

export type ChecklistItemEndpointMap = {
  "GET /api/checklist-items": { method: "GET"; response: ChecklistItemData[] };
  "GET /api/checklist-items/tool": { method: "GET"; response: Array<Pick<ChecklistItemData, "_id" | "id_num" | "name" | "company" | "tool" | "group" | "taskKind" | "taskType" | "taskTypeValue" | "twoSignature" | "must" | "link" | "workTime" | "openOnItself" | "chapter">> };
  "GET /api/checklist-items/chapters": { method: "GET"; response: Array<Pick<ChecklistItemData, "_id" | "name" | "link">> };
};
