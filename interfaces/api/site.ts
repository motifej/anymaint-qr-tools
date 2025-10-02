import { CompanyData } from "./company";

export type SiteData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name: string;
  seq?: number;
  customFields: Record<string, unknown>;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type SiteEndpointMap = {
  "GET /api/sites": { method: "GET"; query?: { show?: string; company?: string }; response: SiteData[] };
};
