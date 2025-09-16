import type { ReportData } from "../models";

export type DynamicReportEndpointMap = {
  "GET /api/dynamic-report/data/:id": { method: "GET"; params: { id: string }; response: unknown[] };
  "GET /api/dynamic-report/:key": { method: "GET"; params: { key: string }; response: ReportData };
  "PUT /api/dynamic-report/:id": { method: "PUT"; params: { id: string }; body: Partial<ReportData>; response: ReportData };
  "DELETE /api/dynamic-report/:id": { method: "DELETE"; params: { id: string }; response: void };
};
