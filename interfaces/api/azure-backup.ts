import { CompanyData } from "./company";
import { UserData } from "./user";

export type AzureBackupData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  fallbackEmail?: string;
  backupTime?: string;
  isProcessInProgress: boolean;
  accountName?: string;
  accountKey?: string;
  shareName?: string;
  isDeleted: boolean;
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export type AzureBackupTrackerData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  azureBackup: string | AzureBackupData;
  succeeded: boolean;
  failed: boolean;
  message?: string;
  mailSent: boolean;
  emails?: string;
  fileName?: string;
  type?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type AzureBackupConfigBody = Partial<AzureBackupData>;

export type AzureBackupEndpointMap = {
  "GET /api/azure-backup": { method: "GET"; response: AzureBackupData };
  "GET /api/azure-backup/password": { method: "GET"; response: { accountKey?: string } };
  "GET /api/azure-backup/logs": { method: "GET"; response: AzureBackupTrackerData[] };
};
