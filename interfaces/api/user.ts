import { CompanyData } from "./company";
import { FileData } from "./files";
import { DepartmentData } from "./department";
import { SiteData } from "./site";

export type UserData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  username: string;
  email: string;
  remember?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  picture?: string;
  noEmailNotification?: boolean;
  dontAssignEvents: boolean;
  roles: string[];
  customFields: Record<string, unknown>;
  isTemporaryPassword: boolean;
  landingPage: string;
  dashboard: Record<string, unknown>;
  seq?: number;
  language?: string;
  image?: string | FileData;
  department: (string | DepartmentData)[];
  dashboardTimePicker: unknown;
  activeEventTimePicker: unknown;
  isDeleted: boolean;
  isWorker: boolean;
  site: (string | SiteData)[];
  otp?: string;
  suspendMessageLogout: boolean;
  suspendMessageWorkingHours: boolean;
  isLoggedOut: boolean;
  columnStates: Record<string, unknown>;
  updatedBy?: string | UserData;
  url?: string;
  blockedForWhatsapp: boolean;
  lastLoggedout?: Date;
  workShift?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type UserListQuery = { company?: string; lastFetched?: string };

export type UserSearchBody = {
  tableName?: string;
  search: Array<{ field: string; text: string }>;
  row?: number;
  timezone?: string;
};

export type UserEndpointMap = {
  "GET /api/user/": { method: "GET"; query?: UserListQuery; response: (UserData & { department: DepartmentData[] })[] };
  "GET /api/user/:id": { method: "GET"; params: { id: string }; response: UserData | null };
};
