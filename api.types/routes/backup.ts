import type { BackupData } from "../models";

export type BackupEndpointMap = {
  "GET /api/backup": { method: "GET"; response: Array<Pick<BackupData, "_id" | "company" | "date" | "comments">> };
  "POST /api/backup": { method: "POST"; body: { company: string; comments?: string }; response: Pick<BackupData, "_id" | "company" | "date" | "comments"> };
  "POST /api/backup/restore": { method: "POST"; body: { company: string; backup: string }; response: Pick<BackupData, "_id"> };
  "POST /api/backup/remove/:id": { method: "POST"; params: { id: string }; response: void };
};
