import type { AzureBackupData, AzureBackupTrackerData } from "../models";
export type AzureBackupConfigBody = Partial<AzureBackupData>;

export type AzureBackupEndpointMap = {
  "GET /api/azure-backup": { method: "GET"; response: AzureBackupData };
  "GET /api/azure-backup/password": { method: "GET"; response: { accountKey?: string } };
  "GET /api/azure-backup/logs": { method: "GET"; response: AzureBackupTrackerData[] };
};
