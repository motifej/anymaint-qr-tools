import type { BackupS3Data } from "../models";

export type BackupS3EndpointMap = {
  "GET /api/backup-s3/:id": { method: "GET"; params: { id: string }; response: Omit<BackupS3Data, "otp" | "filePath"> };
  "GET /api/backup-s3/send-otp/:id": { method: "GET"; params: { id: string }; response: { phone: string | null; email: string | null } };
  "GET /api/backup-s3/download-link/:id": { method: "GET"; params: { id: string }; response: { link: string } };
};
