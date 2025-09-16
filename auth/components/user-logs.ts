import type { UserLogsData, UserLoginLogData } from "../models";

export interface UserLogsListQuery { show?: string; company?: string; limit?: string; skip?: string }

export type UserLogsEndpointMap = {
  "GET /api/user-logs": { method: "GET"; query?: UserLogsListQuery; response: UserLogsData[] };
  "GET /api/user-logs/login-logs/count": { method: "GET"; response: { total: number } };
  "GET /api/user-logs/login-logs": { method: "GET"; query?: { limit?: string; skip?: string }; response: UserLoginLogData[] };
  "GET /api/user-logs/count": { method: "GET"; response: { total: number } };
};
