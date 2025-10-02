import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { FileData } from "./files";

export type ChecklistItemData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name: string;
  description?: string;
  image?: string | FileData;
  link?: string;
  procedure: string[];
  procedureName?: string;
  tool?: string | ToolData;
  group?: string | ToolData;
  taskKind?: string;
  taskType?: string | null;
  taskTypeValue?: string;
  must: boolean;
  seq?: number;
  workTime?: number;
  isDeleted: boolean;
  openOnItself: boolean;
  twoSignature: boolean;
  chapter?: string | ChecklistItemData;
  createdAt: Date;
  updatedAt: Date;
};

export type ChecklistItemEndpointMap = {
  "GET /api/checklist-items": { method: "GET"; response: ChecklistItemData[] };
  "GET /api/checklist-items/tool": { method: "GET"; response: Array<Pick<ChecklistItemData, "_id" | "id_num" | "name" | "company" | "tool" | "group" | "taskKind" | "taskType" | "taskTypeValue" | "twoSignature" | "must" | "link" | "workTime" | "openOnItself" | "chapter">> };
  "GET /api/checklist-items/chapters": { method: "GET"; response: Array<Pick<ChecklistItemData, "_id" | "name" | "link">> };
};
