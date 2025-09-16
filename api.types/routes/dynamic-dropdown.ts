import type { DynamicDropdownData } from "../models";

export type DynamicDropdownEndpointMap = {
  "GET /api/dynamic-dropdown": { method: "GET"; response: DynamicDropdownData[] };
  "GET /api/dynamic-dropdown/:key": { method: "GET"; params: { key: string }; response: DynamicDropdownData[] };
  "GET /api/dynamic-dropdown/id/:id": { method: "GET"; params: { id: string }; response: DynamicDropdownData | null };
};
