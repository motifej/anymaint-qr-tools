import type { DynamicDropdownData } from "../models";

export type DynamicDropdownEndpointMap = {
  "GET /api/dynamic-dropdown": { method: "GET"; response: DynamicDropdownData[] };
  "GET /api/dynamic-dropdown/:key": { method: "GET"; params: { key: string }; response: DynamicDropdownData[] };
  "GET /api/dynamic-dropdown/id/:id": { method: "GET"; params: { id: string }; response: DynamicDropdownData | null };
  "POST /api/dynamic-dropdown": { method: "POST"; body: Partial<DynamicDropdownData>; response: DynamicDropdownData };
  "PUT /api/dynamic-dropdown/:id": { method: "PUT"; params: { id: string }; body: Partial<DynamicDropdownData>; response: DynamicDropdownData };
  "PATCH /api/dynamic-dropdown/import-add-big-dropdown/:key": { method: "PATCH"; params: { key: string }; body: unknown; response: { table: string; big: number } };
  "PATCH /api/dynamic-dropdown/import-big-dropdown/:key": { method: "PATCH"; params: { key: string }; body: unknown; response: { table: string; big: number } };
  "DELETE /api/dynamic-dropdown/:id": { method: "DELETE"; params: { id: string }; response: void };
};
