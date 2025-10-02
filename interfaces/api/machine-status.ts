import type { PaginatedResponse } from "../common/pagination";
import { CompanyData } from "./company";
import { UserData } from "./user";
import { ToolData } from "./tools";
import { DepartmentData } from "./department";

export type MachineStatusData = {
  id_num: number;
  _id: string;
  name: string;
  title: string;
  customFields: Record<string, unknown>;
  company: string | CompanyData;
  createdBy?: string | UserData;
  severity: number;
  tool: (string | ToolData)[];
  group: (string | ToolData)[];
  worker?: string | UserData;
  workerDepartment?: string | DepartmentData;
  seq?: number;
  frequency: number;
  mesTitle?: string;
  translationKey?: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export interface MachineStatusListQuery {
  show?: string;
  company?: string;
  lastFetched?: string;
  limit?: string;
  skip?: string;
}

export interface MachineStatusSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
}

export type MachineStatusEndpointMap = {
  "GET /api/machine-statuses": { method: "GET"; query?: MachineStatusListQuery; response: MachineStatusData[] | PaginatedResponse<MachineStatusData> };
};
