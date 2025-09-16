import type { DepartmentData } from "../models";

export interface DepartmentSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
}

export type DepartmentEndpointMap = {
  "GET /api/departments": { method: "GET"; response: DepartmentData[] };
};
