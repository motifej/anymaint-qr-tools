import type { DepartmentData } from "../models";

export interface DepartmentSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
}

export type DepartmentEndpointMap = {
  "GET /api/departments": { method: "GET"; response: DepartmentData[] };
  "POST /api/departments": { method: "POST"; body: Partial<DepartmentData>; response: DepartmentData };
  "POST /api/departments/search": { method: "POST"; body: DepartmentSearchBody; response: Array<Partial<DepartmentData>> };
  "PUT /api/departments/:id": { method: "PUT"; params: { id: string }; body: Partial<DepartmentData>; response: DepartmentData };
  "DELETE /api/departments/:id": { method: "DELETE"; params: { id: string }; response: void };
};
