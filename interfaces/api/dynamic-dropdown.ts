import { CompanyData } from "./company";
import { MenuData } from "./menu";

export type DynamicDropdownData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  menu?: string | MenuData;
  name?: string;
  key?: string;
  customFields: Record<string, unknown>;
  seq?: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type DynamicDropdownEndpointMap = {
  "GET /api/dynamic-dropdown": { method: "GET"; response: DynamicDropdownData[] };
  "GET /api/dynamic-dropdown/:key": { method: "GET"; params: { key: string }; response: DynamicDropdownData[] };
  "GET /api/dynamic-dropdown/id/:id": { method: "GET"; params: { id: string }; response: DynamicDropdownData | null };
};
