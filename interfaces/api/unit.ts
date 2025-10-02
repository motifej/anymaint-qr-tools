import { CompanyData } from "./company";
import { UserData } from "./user";

export type UnitData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name: string;
  category: string;
  toUnit?: string;
  ratio?: number;
  isDeleted: boolean;
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export type UnitEndpointMap = {
  "GET /api/units": { method: "GET"; response: UnitData[] };
  "GET /api/units/options": { method: "GET"; response: Pick<UnitData, "_id" | "name">[] };
};
