import { CompanyData } from "./company";

export type SizeData = {
  _id: string;
  company: string | CompanyData;
  backup: number;
  backupSize: number;
  users: number;
  usersSize: number;
  files: number;
  mongoSize: number;
  s3Size: number;
  totalRequests: number;
  createdAt: Date;
  updatedAt: Date;
};
