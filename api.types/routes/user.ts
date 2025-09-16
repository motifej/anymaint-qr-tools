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
  "POST /api/user/": { method: "POST"; body: Partial<UserData>; response: UserData };
  "PUT /api/user/:id": { method: "PUT"; params: { id: string }; body: Partial<UserData>; response: UserData };
  "PUT /api/user/update-state/:id": { method: "PUT"; params: { id: string }; body: Partial<UserData>; response: UserData };
  "GET /api/user/:id": { method: "GET"; params: { id: string }; response: UserData | null };
  "PATCH /api/user/import-big-users": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
  "PATCH /api/user/import-add-big-users": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
  "PATCH /api/user/import-big-workers": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
  "PATCH /api/user/import-add-big-workers": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
  "PATCH /api/user/:id": { method: "PATCH"; params: { id: string }; body: Partial<UserData>; response: UserData };
  "DELETE /api/user/:id": { method: "DELETE"; params: { id: string }; response: void };
  "POST /api/user/uploadPicture": { method: "POST"; body: FormData; response: FileData };
  "POST /api/user/uploadPptxTemplate": { method: "POST"; body: FormData; response: { success: boolean } };
  "POST /api/user/send-close-pm": { method: "POST"; body: { maintenanceIds: string[] }; response: { success: boolean } };
  "POST /api/user/send-email/:type": { method: "POST"; params: { type: string }; body: { to: string; subject: string; html: string }; response: { success: boolean } };
  "POST /api/user/send-email-table/:type": { method: "POST"; params: { type: string }; body: { to: string; subject: string; table: Array<Record<string, string | number | null>> }; response: { success: boolean } };
  "POST /api/user/validate": { method: "POST"; body: Partial<UserData>; response: UserData };
  "POST /api/user/validate-user": { method: "POST"; body: Partial<UserData>; response: { success: boolean } };
  "POST /api/user/block-user": { method: "POST"; body: { userId: string }; response: { success: boolean } };
  "POST /api/user/send-push": { method: "POST"; body: { message: string }; response: { success: boolean } };
  "POST /api/user/search": { method: "POST"; body: UserSearchBody; response: UserData[] };
};
