import { CompanyData } from "./company";
import { UserData } from "./user";

export type DataFormatData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  formatText: string;
  isDeleted: boolean;
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export type DataFormatEndpointMap = {
  "GET /api/data-formats": { method: "GET"; response: DataFormatData[] };
  "GET /api/data-formats/options": { method: "GET"; response: Array<Pick<DataFormatData, "_id" | "formatText">> };
};
