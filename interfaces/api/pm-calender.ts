import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { MaintenanceData } from "./maintenance";
import { EventData } from "./events";
import { UserData } from "./user";

export type PmCalenderData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  tool?: string | ToolData;
  maintenance?: string | MaintenanceData;
  dueDate?: Date;
  actualDate?: Date;
  event?: string | EventData;
  tempEvent?: string | EventData;
  worker?: string | UserData;
  seq?: number;
  status?: string;
  customFields: Record<string, unknown>;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type PmCalenderEndpointMap = {
  "GET /api/pm-calender": { method: "GET"; response: PmCalenderData[] };
  "GET /api/pm-calender/:id": { method: "GET"; params: { id: string }; response: PmCalenderData | null };
};
