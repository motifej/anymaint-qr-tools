import { CompanyData } from "./company";
import { MeasurementData } from "./measurement";
import { MeasurementResultData } from "./measurement-result";
import { UserData } from "./user";

export type MeasurementResultLogData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  measurement: string | MeasurementData;
  data?: MeasurementResultData;
  type?: string;
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export type MeasurementResultLogEndpointMap = {
  "GET /api/measurement-result-logs": { method: "GET"; response: MeasurementResultLogData[] };
};
