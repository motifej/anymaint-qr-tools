import type { WarehouseData } from "../models";

export type WarehouseEndpointMap = {
  "GET /api/warehouses": { method: "GET"; query?: { show?: string; company?: string }; response: WarehouseData[] };
  "POST /api/warehouses": { method: "POST"; body: Partial<WarehouseData>; response: WarehouseData };
  "PUT /api/warehouses/:id": { method: "PUT"; params: { id: string }; body: Partial<WarehouseData>; response: WarehouseData };
  "DELETE /api/warehouses/:id": { method: "DELETE"; params: { id: string }; response: void };
  "PATCH /api/warehouses/import-add-big-warehouses": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
  "PATCH /api/warehouses/import-big-warehouses": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
};
