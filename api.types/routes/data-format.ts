import type { DataFormatData } from "../models";

export type DataFormatEndpointMap = {
  "GET /api/data-formats": { method: "GET"; response: DataFormatData[] };
  "GET /api/data-formats/options": { method: "GET"; response: Array<Pick<DataFormatData, "_id" | "formatText">> };
  "POST /api/data-formats": { method: "POST"; body: Partial<DataFormatData>; response: DataFormatData };
  "PUT /api/data-formats/:id": { method: "PUT"; params: { id: string }; body: Partial<DataFormatData>; response: DataFormatData };
  "DELETE /api/data-formats/:id": { method: "DELETE"; params: { id: string }; response: void };
};
