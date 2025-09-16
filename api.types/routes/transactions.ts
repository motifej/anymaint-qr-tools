import type { TransactionData } from "../models";

export type TransactionsEndpointMap = {
  "GET /api/transactions": { method: "GET"; query?: { time?: string }; response: TransactionData[] };
  "GET /api/transactions/tool-list": { method: "GET"; response: TransactionData[] };
};
