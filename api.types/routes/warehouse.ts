import type { WarehouseData } from "../models";

export type WarehouseEndpointMap = {
  "GET /api/warehouses": { method: "GET"; query?: { show?: string; company?: string }; response: WarehouseData[] };
};
