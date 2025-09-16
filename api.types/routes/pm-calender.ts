import type { PmCalenderData } from "../models";

export type PmCalenderEndpointMap = {
  "GET /api/pm-calender": { method: "GET"; response: PmCalenderData[] };
  "GET /api/pm-calender/:id": { method: "GET"; params: { id: string }; response: PmCalenderData | null };
};
