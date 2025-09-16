import type { ToolData } from "../models";

export type ToolsApiEndpointMap = {
  "GET /v1/integration/tools/": { method: "GET"; response: ToolData[] };
};
