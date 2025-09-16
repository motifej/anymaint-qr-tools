import type { ReportSummaryData, AssignedColumnData } from "../models";

export type ReportSummaryEndpointMap = {
  "GET /api/report-summary": { method: "GET"; response: ReportSummaryData[] };
  "GET /api/report-summary/last-update-summary-date": { method: "GET"; response: { _id: string; value?: string } | null };
};
