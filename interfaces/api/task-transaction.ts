import { CompanyData } from "./company";
import { ChecklistItemData } from "./checklist-item";
import { ToolData } from "./tools";
import { EventData } from "./events";
import { UserData } from "./user";
import { FileData } from "./files";

export type TaskTransactionData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  task?: string | ChecklistItemData;
  tool?: string | ToolData;
  event?: string | EventData;
  seq?: number;
  worker?: string | UserData;
  user?: string | UserData;
  transactionValue?: string | null;
  isCompleted: boolean;
  comment?: string;
  attachments: (string | FileData)[];
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export interface TaskTransactionListQuery { limit?: string; skip?: string }

export type TaskTransactionEndpointMap = {
  "GET /api/task-transactions/tool-transaction-count/:id": { method: "GET"; params: { id: string }; response: { taskTransaction: number } };
  "GET /api/task-transactions/tool-transaction/:id": { method: "GET"; params: { id: string }; query?: TaskTransactionListQuery; response: TaskTransactionData[] };
  "GET /api/task-transactions": { method: "GET"; query?: { company?: string }; response: TaskTransactionData[] };
  "GET /api/task-transactions/event/:id": { method: "GET"; params: { id: string }; response: Pick<TaskTransactionData, "user" | "task" | "updatedAt" | "completedAt">[] };
  "GET /api/task-transactions/:id": { method: "GET"; params: { id: string }; response: Pick<TaskTransactionData, "_id" | "task">[] };
};
