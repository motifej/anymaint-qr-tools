import type { BackupData } from "../models";

export type BackupEndpointMap = {
  "GET /api/backup": { method: "GET"; response: Array<Pick<BackupData, "_id" | "company" | "date" | "comments">> };
};
