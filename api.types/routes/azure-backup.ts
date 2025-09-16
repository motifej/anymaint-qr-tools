import type { AzureBackupData, AzureBackupTrackerData } from "../models";
export type AzureBackupConfigBody = Partial<AzureBackupData>;

export type AzureBackupEndpointMap = {
  "GET /api/azure-backup": { method: "GET"; response: AzureBackupData };
  "GET /api/azure-backup/password": { method: "GET"; response: { accountKey?: string } };
  "GET /api/azure-backup/logs": { method: "GET"; response: AzureBackupTrackerData[] };
  "POST /api/azure-backup/do-backup": { method: "POST"; response: void };
  "PUT /api/azure-backup": { method: "PUT"; body: AzureBackupConfigBody; response: AzureBackupData };
  "PUT /api/azure-backup/password": { method: "PUT"; body: { accountKey: string }; response: void };
};
