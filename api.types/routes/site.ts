import type { SiteData } from "../models/site";

export type SiteEndpointMap = {
  "GET /api/sites": { method: "GET"; query?: { show?: string; company?: string }; response: SiteData[] };
  "POST /api/sites": { method: "POST"; body: Partial<SiteData>; response: SiteData };
  "PUT /api/sites/:id": { method: "PUT"; params: { id: string }; body: Partial<SiteData>; response: SiteData };
  "DELETE /api/sites/:id": { method: "DELETE"; params: { id: string }; response: void };
};
