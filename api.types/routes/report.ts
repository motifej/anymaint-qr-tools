import type { ReportData } from "../models";

export type DynamicReportEndpointMap = {
  "GET /api/dynamic-report/data/:id": { method: "GET"; params: { id: string }; response: unknown[] };
  "GET /api/dynamic-report/:key": { method: "GET"; params: { key: string }; response: ReportData };
};
