import type { GeneralLogData } from "../models";

export interface GeneralLogsListQuery { limit?: string; skip?: string; section?: string }

export type GeneralLogsEndpointMap = {
  "GET /api/general-logs": { method: "GET"; query?: GeneralLogsListQuery; response: GeneralLogData[] };
  "GET /api/general-logs/count": { method: "GET"; response: { total: number } };
};
