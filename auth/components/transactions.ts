import type { TransactionData } from "../models";

export type TransactionsEndpointMap = {
  "GET /api/transactions": { method: "GET"; query?: { time?: string }; response: TransactionData[] };
  "GET /api/transactions/tool-list": { method: "GET"; response: TransactionData[] };
  "POST /api/transactions": { method: "POST"; body: Partial<TransactionData>; response: TransactionData };
  "PUT /api/transactions/:id": { method: "PUT"; params: { id: string }; body: Partial<TransactionData>; response: TransactionData };
  "DELETE /api/transactions/:id": { method: "DELETE"; params: { id: string }; response: void };
  "PATCH /api/transactions/import-big-tool-transactions": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
};
