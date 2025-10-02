import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { UserData } from "./user";

export type ToolPointerData = {
  _id: string;
  company: string | CompanyData;
  tools: (string | ToolData)[];
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export type ToolPointerEndpointMap = {
  "GET /api/tool-pointers": { method: "GET"; response: ToolPointerData | null };
};
