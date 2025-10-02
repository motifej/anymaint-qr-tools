import type { PaginationQuery } from "../common/pagination";
import type { SortingQuery } from "../common/sorting";

import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { MachineStatusData } from "./machine-status";
import { MaintenanceTypeData } from "./maintenance-type";
import { UserData } from "./user";
import { DepartmentData } from "./department";
import { FileData } from "./files";
import { MaintenanceData } from "./maintenance";
import { ProcedureData } from "./procedure";
import { PartData } from "./part";
import { ChecklistItemData } from "./checklist-item";

export type EventAuditTrailData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  event?: string | EventData;
  type?: number;
  isMaintenance?: boolean;
  isSignaturePerson?: boolean;
  data: Record<string, unknown>;
  seq?: number;
  createdAt: Date;
  updatedAt: Date;
};

export type EventData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  tool?: string | ToolData;
  tempPmCalendar?: string;
  machineStatus?: string | MachineStatusData;
  maintenanceType?: string | MaintenanceTypeData;
  start: Date;
  finish?: Date;
  problemDesc?: string;
  solutionDesc?: string;
  partsReplaced?: string;
  checklist?: Record<string, unknown>;
  worker?: string | UserData;
  responsiblePerson?: string | UserData;
  responsibleDepartment?: string | DepartmentData;
  file: (string | FileData)[];
  maintenance?: string | MaintenanceData;
  oldMaintenance?: string | MaintenanceData;
  done: boolean;
  isDeleted: boolean;
  department?: string | DepartmentData;
  custom?: Record<string, unknown>;
  customFields: Record<string, unknown>;
  pmCustomFields: Record<string, unknown>;
  parts: Array<{
    part?: string | PartData;
    quantity?: number;
  }>;
  zorg_id?: number;
  isWaReporter: boolean;
  waReporterNumber?: string;
  createdBy?: string | UserData;
  updatedBy?: string | UserData;
  firstChangedBy?: string | UserData;
  firstChangedAt?: Date;
  signaturePerson?: string | UserData;
  checklistItems: Array<{
    checklistItem?: string | ChecklistItemData;
    completed?: boolean;
    toolChecked?: boolean;
    eventChecked?: boolean;
    value?: string | null;
    comment?: string | null;
    attachments?: (string | FileData)[];
    signature?: string | UserData;
  }>;
  scheduleWork?: Date;
  firstSignaturePerson?: string | UserData;
  secondSignaturePerson?: string | UserData;
  isWaPmCreated: boolean;
  hideDataInGraphs: boolean;
  taskProcedure?: string | ProcedureData;
  status: string;
  downtime?: number;
  qaApproval?: string | UserData;
  qaApprovalTime?: Date;
  smsId: string[];
  customTable?: string;
  childEvents: (string | EventData)[];
  parentEvent?: string | EventData;
  createdAt: Date;
  updatedAt: Date;
};

export interface EventIdParams { id: string; }
export interface EventToolParams { tool: string; }
export interface EventIdWithToolParams { id: string; eventId: string; }

export type EventsListQuery = PaginationQuery & SortingQuery;

export type EventsHistoryQuery = PaginationQuery;

export type CreateEventBody = Partial<EventData>;
export type UpdateEventBody = Partial<EventData>;

export interface UpdateMultipleEventsBody { events: Partial<EventData>[]; }
export interface UpdateBulkEventsBody { events: Partial<EventData>[]; }
export interface DeleteBulkBody { ids: string[]; }

export type EventEndpointMap = {
  "GET /api/events/count": { method: "GET"; response: { count: number } };
  "GET /api/events/last-month-count": { method: "GET"; response: { count: number } };
  "GET /api/events/events-count/:tool": { method: "GET"; params: EventToolParams; response: { events: number } };
  "GET /api/events/active-events": { method: "GET"; response: EventData[] };
  "GET /api/events/search/:search": { method: "GET"; params: { search: string }; response: EventData[] };
  "GET /api/events/audit-trail/:id": { method: "GET"; params: EventIdParams; response: EventAuditTrailData[] };
  "GET /api/events/history/:id?": { method: "GET"; params?: EventIdParams; query?: EventsHistoryQuery; response: EventData[] };
  "GET /api/events/events-history": { method: "GET"; query?: EventsHistoryQuery; response: EventData[] };
  "GET /api/events/events-history-for-calendar": { method: "GET"; query?: EventsHistoryQuery; response: EventData[] };
  "GET /api/events/:id?": { method: "GET"; params?: EventIdParams; query?: EventsListQuery; response: EventData[] };
  "GET /api/events/get-history/:id": { method: "GET"; params: EventIdParams; response: EventData[] };
  "GET /api/events/get/:id": { method: "GET"; params: EventIdParams; response: EventData | null };
};
