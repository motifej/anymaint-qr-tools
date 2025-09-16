import type { TaskTransactionData } from "../models";

export interface TaskTransactionListQuery { limit?: string; skip?: string }

export type TaskTransactionEndpointMap = {
  "GET /api/task-transactions/tool-transaction-count/:id": { method: "GET"; params: { id: string }; response: { taskTransaction: number } };
  "GET /api/task-transactions/tool-transaction/:id": { method: "GET"; params: { id: string }; query?: TaskTransactionListQuery; response: TaskTransactionData[] };
  "GET /api/task-transactions": { method: "GET"; query?: { company?: string }; response: TaskTransactionData[] };
  "GET /api/task-transactions/event/:id": { method: "GET"; params: { id: string }; response: Pick<TaskTransactionData, "user" | "task" | "updatedAt" | "completedAt">[] };
  "GET /api/task-transactions/:id": { method: "GET"; params: { id: string }; response: Pick<TaskTransactionData, "_id" | "task">[] };
  "PUT /api/task-transactions/:id": { method: "PUT"; params: { id: string }; body: Partial<TaskTransactionData>; response: TaskTransactionData };
};
