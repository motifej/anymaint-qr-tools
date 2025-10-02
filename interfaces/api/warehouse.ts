import { CompanyData } from "./company";
import { ToolData } from "./tools";

export type WarehouseData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name: string;
  tool?: string | ToolData;
  seq?: number;
  customFields: Record<string, unknown>;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type WarehouseEndpointMap = {
  "GET /api/warehouses": { method: "GET"; query?: { show?: string; company?: string }; response: WarehouseData[] };
};
