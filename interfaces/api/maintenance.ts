import type { PaginatedResponse } from "../common/pagination";
import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { MaintenanceTypeData } from "./maintenance-type";
import { UserData } from "./user";
import { DepartmentData } from "./department";
import { FileData } from "./files";
import { ChecklistItemData } from "./checklist-item";
import { ProcedureData } from "./procedure";
import { PartData } from "./part";
import { MeasurementData } from "./measurement";

export type MaintenanceData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name?: string;
  tool: string | ToolData;
  type: string | MaintenanceTypeData;
  period: number;
  grayLine?: number;
  redLine?: number;
  notifyBefore?: number;
  worker?: string | UserData;
  workerDepartment?: string | DepartmentData;
  file: (string | FileData)[];
  description?: string;
  isDeleted: boolean;
  isCompleted: boolean;
  dueDate?: Date;
  nextPM?: Date;
  oldNextPM?: Date;
  lastPM?: Date;
  isFreeze: boolean;
  isAutomaticNextPM: boolean;
  automaticNextPMDay: number;
  customFields: Record<string, unknown>;
  checklistItems: (string | ChecklistItemData)[];
  procedures: (string | ProcedureData)[];
  seq?: number;
  department?: string | DepartmentData;
  maintenanceTime?: string;
  isGrayLine: boolean;
  isRedLine: boolean;
  isPMCalender: boolean;
  taskProcedure?: string | ProcedureData;
  updatedBy?: string | UserData;
  url?: string;
  closeAfter?: number;
  isLogNeeded: boolean;
  inventoryParts: (string | PartData)[];
  measurements: (string | MeasurementData)[];
  createdAt: Date;
  updatedAt: Date;
};

export interface MaintenanceListQuery { show?: string; company?: string; limit?: string; skip?: string }

export interface MaintenanceSearchBody { search: Array<{ field: string; text: string }>; rowQuantity?: number }

export type MaintenanceEndpointMap = {
  "GET /api/maintenance/init": { method: "GET"; response: { tools: ToolData[]; types: string[] } };
  "GET /api/maintenance/types": { method: "GET"; response: string[] };
  "GET /api/maintenance/types/:id_num": { method: "GET"; params: { id_num: string }; response: MaintenanceData[] };
  "GET /api/maintenance": { method: "GET"; query?: MaintenanceListQuery; response: MaintenanceData[] | PaginatedResponse<MaintenanceData> };
  "GET /api/maintenance/:id": { method: "GET"; params: { id: string }; response: MaintenanceData | null };
};
