import type { DataFormatData } from "../models";

export type DataFormatEndpointMap = {
  "GET /api/data-formats": { method: "GET"; response: DataFormatData[] };
  "GET /api/data-formats/options": { method: "GET"; response: Array<Pick<DataFormatData, "_id" | "formatText">> };
};
