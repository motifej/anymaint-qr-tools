import { CompanyData } from "./company";
import { UserData } from "./user";
import { MaintenanceData } from "./maintenance";
import { ToolData } from "./tools";
import { MeasurementData } from "./measurement";
import { FileData } from "./files";

export type GeneralLogsData = {
  _id: string;
  company: string | CompanyData;
  user?: string | UserData;
  maintenance?: string | MaintenanceData;
  maintenances?: (string | MaintenanceData)[];
  maintenanceIds?: number[];
  tool?: string | ToolData;
  measurement?: string | MeasurementData;
  oldFile?: string | FileData;
  file?: string | FileData;
  procedure?: string;
  section?: string;
  oldValues: Record<string, unknown>;
  newValues: Record<string, unknown>;
  type?: string;
  url?: string;
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export interface GeneralLogsListQuery { limit?: string; skip?: string; section?: string }

export type GeneralLogsEndpointMap = {
  "GET /api/general-logs": { method: "GET"; query?: GeneralLogsListQuery; response: GeneralLogsData[] };
  "GET /api/general-logs/count": { method: "GET"; response: { total: number } };
};
