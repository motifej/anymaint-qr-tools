import { CompanyData } from "./company";

export type ReportSummaryData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  monthDate?: string;
  date?: Date;
  pm?: number;
  down?: number;
  up?: number;
  pmPercent?: number;
  downPercent?: number;
  upPercent?: number;
  plannedPmCalendar?: number;
  performedPmCalendar?: number;
  plannedPm?: number;
  performedPm?: number;
  plannedPmWorkHours?: number;
  actualPmWorkHours?: number;
  downtimeWorkHoursFm?: number;
  downtimeWorkHoursPm?: number;
  downtimeEvents?: number;
  downtimeTools?: number;
  customFields: Record<string, unknown>;
  seq?: number;
  createdAt: Date;
  updatedAt: Date;
};

export type ReportSummaryEndpointMap = {
  "GET /api/report-summary": { method: "GET"; response: ReportSummaryData[] };
  "GET /api/report-summary/last-update-summary-date": { method: "GET"; response: { _id: string; value?: string } | null };
};
