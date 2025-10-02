import { CompanyData } from "./company";
import { UserData } from "./user";
import { MenuData } from "./menu";

export type ReportData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  createdBy?: string | UserData;
  menu?: string | MenuData;
  name?: string;
  key?: string;
  reportType?: string;
  qry?: string;
  criteria?: Record<string, unknown>;
  seq?: number;
  isDeleted: boolean;
  specialReportType: number;
  createdAt: Date;
  updatedAt: Date;
};

export type DynamicReportEndpointMap = {
  "GET /api/dynamic-report/data/:id": { method: "GET"; params: { id: string }; response: unknown[] };
  "GET /api/dynamic-report/:key": { method: "GET"; params: { key: string }; response: ReportData };
};
