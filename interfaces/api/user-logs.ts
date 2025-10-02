import { CompanyData } from "./company";
import { UserData } from "./user";

export type UserLogsData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  user?: string | UserData;
  login: Date;
  logout: Date | null;
  ip?: string;
  browser?: string;
  location?: string;
  loginType?: number;
  logoutType?: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type UserLoginLogData = {
  id_num: number;
  _id: string;
  companyName?: string;
  username?: string;
  ip?: string;
  browser?: string;
  location?: string;
  success: boolean;
  error?: string;
  createdAt: Date;
};

export interface UserLogsListQuery { show?: string; company?: string; limit?: string; skip?: string }

export type UserLogsEndpointMap = {
  "GET /api/user-logs": { method: "GET"; query?: UserLogsListQuery; response: UserLogsData[] };
  "GET /api/user-logs/login-logs/count": { method: "GET"; response: { total: number } };
  "GET /api/user-logs/login-logs": { method: "GET"; query?: { limit?: string; skip?: string }; response: UserLoginLogData[] };
  "GET /api/user-logs/count": { method: "GET"; response: { total: number } };
};
