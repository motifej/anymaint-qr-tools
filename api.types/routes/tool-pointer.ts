import type { ToolPointerData } from "../models";

export type ToolPointerEndpointMap = {
  "GET /api/tool-pointers": { method: "GET"; response: ToolPointerData | null };
};
