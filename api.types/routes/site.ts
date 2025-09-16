import type { SiteData } from "../models/site";

export type SiteEndpointMap = {
  "GET /api/sites": { method: "GET"; query?: { show?: string; company?: string }; response: SiteData[] };
};
