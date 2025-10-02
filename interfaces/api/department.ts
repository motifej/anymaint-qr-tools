import { CompanyData } from "./company";

export type DepartmentData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name: string;
  dontAssignEvents: boolean;
  seq?: number;
  customFields: Record<string, unknown>;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export interface DepartmentSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
}

export type DepartmentEndpointMap = {
  "GET /api/departments": { method: "GET"; response: DepartmentData[] };
};
