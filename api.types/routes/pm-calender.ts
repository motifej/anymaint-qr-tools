import type { PmCalenderData } from "../models";

export type PmCalenderEndpointMap = {
  "GET /api/pm-calender": { method: "GET"; response: PmCalenderData[] };
  "GET /api/pm-calender/:id": { method: "GET"; params: { id: string }; response: PmCalenderData | null };
  "POST /api/pm-calender": { method: "POST"; body: Partial<PmCalenderData>; response: PmCalenderData };
  "POST /api/pm-calender/update-bulk": { method: "POST"; body: Partial<PmCalenderData>[]; response: { success: boolean } };
  "PUT /api/pm-calender/:id": { method: "PUT"; params: { id: string }; body: Partial<PmCalenderData>; response: PmCalenderData };
  "DELETE /api/pm-calender/:id": { method: "DELETE"; params: { id: string }; response: void };
  "PATCH /api/pm-calender/import-add-big-pm-calendar": { method: "PATCH"; body: FormData; response: { success: boolean } };
  "PATCH /api/pm-calender/import-big-pm-calendar": { method: "PATCH"; body: FormData; response: { success: boolean } };
  "POST /api/pm-calender/send-email": { method: "POST"; body: { to: string; subject: string; html?: string }; response: { success: boolean } };
  "POST /api/pm-calender/send-report-email/:id": { method: "POST"; params: { id: string }; response: { success: boolean } };
};
