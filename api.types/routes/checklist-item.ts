import type { ChecklistItemData } from "../models";

export type ChecklistItemEndpointMap = {
  "GET /api/checklist-items": { method: "GET"; response: ChecklistItemData[] };
  "GET /api/checklist-items/tool": { method: "GET"; response: Array<Pick<ChecklistItemData, "_id" | "id_num" | "name" | "company" | "tool" | "group" | "taskKind" | "taskType" | "taskTypeValue" | "twoSignature" | "must" | "link" | "workTime" | "openOnItself" | "chapter">> };
  "GET /api/checklist-items/chapters": { method: "GET"; response: Array<Pick<ChecklistItemData, "_id" | "name" | "link">> };
  "POST /api/checklist-items": { method: "POST"; body: Partial<ChecklistItemData>; response: ChecklistItemData };
  "PUT /api/checklist-items/:id": { method: "PUT"; params: { id: string }; body: Partial<ChecklistItemData>; response: ChecklistItemData };
  "DELETE /api/checklist-items/:id": { method: "DELETE"; params: { id: string }; response: { success: boolean } };
  "POST /api/checklist-items/:id/uploadPicture": { method: "POST"; params: { id: string }; response: { success: boolean; fileId?: string } };
  "PATCH /api/checklist-items/import-add-big-tasks": { method: "PATCH"; response: { success: boolean } };
  "PATCH /api/checklist-items/import-big-tasks": { method: "PATCH"; response: { success: boolean } };
};
