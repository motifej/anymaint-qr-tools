import { CompanyData } from "./company";

export type BackupData = {
  _id: string;
  company: string | CompanyData;
  date?: Date;
  comments?: string;
  data?: unknown;
  s3Name?: string;
  type: number;
  createdAt: Date;
  updatedAt: Date;
};

export type BackupEndpointMap = {
  "GET /api/backup": { method: "GET"; response: Array<Pick<BackupData, "_id" | "company" | "date" | "comments">> };
};
