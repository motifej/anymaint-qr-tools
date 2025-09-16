import type { PartData } from "../models";

export interface InventoryListQuery { lastFetched?: string; catalogNumbers?: string }

export type InventoryApiEndpointMap = {
  "POST /api/v1/integration/inventory": { method: "POST"; body: Partial<PartData> & { catalogNumber?: string }; response: PartData };
  "GET /api/v1/integration/list-inventory": { method: "GET"; query?: InventoryListQuery; response: PartData[] };
  "GET /api/v1/integration/list-transaction": { method: "GET"; query?: { lastFetched?: string }; response: Array<{ part: Pick<PartData, "id_num" | "catalogNumber" | "name" | "stockQuantity"> & { moveKind?: string | number | null } }> };
};
