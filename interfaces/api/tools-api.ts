import type { ToolData } from "./tools";

export type ToolsApiEndpointMap = {
  "GET /v1/integration/tools/": { method: "GET"; response: ToolData[] };
};
