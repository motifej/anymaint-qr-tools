// FIX: Corrected import name from GeneralLogData to GeneralLogsData.
import type { GeneralLogsData } from "../models";

export interface GeneralLogsListQuery { limit?: string; skip?: string; section?: string }

export type GeneralLogsEndpointMap = {
  "GET /api/general-logs": { method: "GET"; query?: GeneralLogsListQuery; response: GeneralLogsData[] };
  "GET /api/general-logs/count": { method: "GET"; response: { total: number } };
};
