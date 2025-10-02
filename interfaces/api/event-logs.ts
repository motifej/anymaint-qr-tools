import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { EventData } from "./events";
import { MachineStatusData } from "./machine-status";
import { MaintenanceTypeData } from "./maintenance-type";
import { UserData } from "./user";
import { DepartmentData } from "./department";
import { FileData } from "./files";
import { MaintenanceData } from "./maintenance";
import { ProcedureData } from "./procedure";
import { PartData } from "./part";
import { ChecklistItemData } from "./checklist-item";

export type EventLogsData = {
  _id: string;
  company?: string | CompanyData;
  tool?: string | ToolData;
  event?: string | EventData;
  changedData: Record<string, unknown>;
  currentData?: {
    company?: string | CompanyData;
    tool?: string | ToolData;
    machineStatus?: string | MachineStatusData;
    maintenanceType?: string | MaintenanceTypeData;
    start?: Date;
    finish?: Date;
    problemDesc?: string;
    solutionDesc?: string;
    partsReplaced?: string;
    checklist?: Record<string, unknown>;
    worker?: string | UserData;
    responsiblePerson?: string | UserData;
    responsibleDepartment?: string | DepartmentData;
    file?: (string | FileData)[];
    maintenance?: string | MaintenanceData;
    oldMaintenance?: string | MaintenanceData;
    done?: boolean;
    isDeleted?: boolean;
    department?: string | DepartmentData;
    custom?: Record<string, unknown>;
    customFields?: Record<string, unknown>;
    pmCustomFields?: Record<string, unknown>;
    parts?: Array<{
      part?: string | PartData;
      quantity?: number;
    }>;
    zorg_id?: number;
    isWaReporter?: boolean;
    waReporterNumber?: string;
    createdBy?: string | UserData;
    updatedBy?: string | UserData;
    firstChangedBy?: string | UserData;
    firstChangedAt?: Date;
    signaturePerson?: string | UserData;
    checklistItems?: Array<{
      checklistItem?: string | ChecklistItemData;
      completed?: boolean;
      value?: string | null;
    }>;
    scheduleWork?: Date;
    firstSignaturePerson?: string | UserData;
    secondSignaturePerson?: string | UserData;
    isWaPmCreated?: boolean;
    hideDataInGraphs?: boolean;
    taskProcedure?: string | ProcedureData;
    status?: string;
    downtime?: number;
    qaApproval?: string | UserData;
    qaApprovalTime?: Date;
  };
  type?: string;
  createdAt: Date;
  updatedAt: Date;
};

export interface EventLogsListQuery { limit?: string; skip?: string; }

export type EventLogsEndpointMap = {
  "GET /api/event-logs/count": { method: "GET"; response: { total: number } };
  "GET /api/event-logs/countSLA": { method: "GET"; response: { total: number } };
  "GET /api/event-logs/search/:search": { method: "GET"; params: { search: string }; response: EventLogsData[] };
  "GET /api/event-logs/sla/": { method: "GET"; query?: EventLogsListQuery; response: EventLogsData[] };
  "GET /api/event-logs": { method: "GET"; query?: EventLogsListQuery; response: EventLogsData[] };
};
