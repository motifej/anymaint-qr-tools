import type { ReportSummaryData, AssignedColumnData } from "../models";

export type ReportSummaryEndpointMap = {
  "GET /api/report-summary": { method: "GET"; response: ReportSummaryData[] };
  "GET /api/report-summary/last-update-summary-date": { method: "GET"; response: { _id: string; value?: string } | null };
  "PUT /api/report-summary/:id": { method: "PUT"; params: { id: string }; body: Partial<ReportSummaryData>; response: ReportSummaryData };
  "POST /api/report-summary/generate-report-summary": { method: "POST"; response: { _id: string; value?: string } };
  "GET /api/report-summary/assign-column": { method: "GET"; response: AssignedColumnData | null };
  "POST /api/report-summary/assign-column": { method: "POST"; body: AssignedColumnData; response: AssignedColumnData };
  "POST /api/report-summary/generate-recent-report-summary": { method: "POST"; response: { success?: boolean } };
};
