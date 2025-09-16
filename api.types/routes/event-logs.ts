import type { GeneralLogData } from "../models";

export interface EventLogsListQuery { limit?: string; skip?: string; }

export type EventLogsEndpointMap = {
  "GET /api/event-logs/count": { method: "GET"; response: { total: number } };
  "GET /api/event-logs/countSLA": { method: "GET"; response: { total: number } };
  "GET /api/event-logs/search/:search": { method: "GET"; params: { search: string }; response: GeneralLogData[] };
  "GET /api/event-logs/sla/": { method: "GET"; query?: EventLogsListQuery; response: GeneralLogData[] };
  "GET /api/event-logs": { method: "GET"; query?: EventLogsListQuery; response: GeneralLogData[] };
};
