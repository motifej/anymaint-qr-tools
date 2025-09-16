import type { UserData, FileData, DepartmentData } from "../models";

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
