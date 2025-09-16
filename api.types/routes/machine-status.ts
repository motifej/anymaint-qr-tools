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
};
