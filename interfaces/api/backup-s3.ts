import { CompanyData } from "./company";
import { UserData } from "./user";

export type BackupS3Data = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  user?: string | UserData;
  otp?: string;
  isDownloaded?: boolean;
  downloadedAt?: Date;
  filePath?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type BackupS3EndpointMap = {
  "GET /api/backup-s3/:id": { method: "GET"; params: { id: string }; response: Omit<BackupS3Data, "otp" | "filePath"> };
  "GET /api/backup-s3/send-otp/:id": { method: "GET"; params: { id: string }; response: { phone: string | null; email: string | null } };
  "GET /api/backup-s3/download-link/:id": { method: "GET"; params: { id: string }; response: { link: string } };
};
