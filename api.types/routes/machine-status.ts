import type { MachineStatusData } from "../models";
import type { PaginatedResponse } from "../common/pagination";

export interface MachineStatusListQuery {
  show?: string;
  company?: string;
  lastFetched?: string;
  limit?: string;
  skip?: string;
}

export interface MachineStatusSearchBody {
  search: Array<{ field: string; text: string }>;
  rowQuantity?: number;
}

export type MachineStatusEndpointMap = {
  "GET /api/machine-statuses": { method: "GET"; query?: MachineStatusListQuery; response: MachineStatusData[] | PaginatedResponse<MachineStatusData> };
  "POST /api/machine-statuses": { method: "POST"; body: Partial<MachineStatusData>; response: MachineStatusData };
  "POST /api/machine-statuses/bulk": { method: "POST"; body: Partial<MachineStatusData>[]; response: MachineStatusData[] };
  "POST /api/machine-statuses/search": { method: "POST"; body: MachineStatusSearchBody; response: Partial<MachineStatusData>[] };
  "PUT /api/machine-statuses/:statusId": { method: "PUT"; params: { statusId: string }; body: Partial<MachineStatusData>; response: MachineStatusData };
  "DELETE /api/machine-statuses/:statusId": { method: "DELETE"; params: { statusId: string }; response: void };
};
