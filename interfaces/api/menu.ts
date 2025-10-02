import { CompanyData } from "./company";
import { UserData } from "./user";

export type MenuData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  createdBy?: string | UserData;
  name?: string;
  key?: string;
  seq?: number;
  type: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type MenuEndpointMap = {
  "GET /api/menus": { method: "GET"; response: MenuData[] };
};
