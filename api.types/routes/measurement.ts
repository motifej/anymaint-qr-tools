import type { MeasurementData } from "../models";

export type MeasurementEndpointMap = {
  "GET /api/measurements": { method: "GET"; response: MeasurementData[] };
  "GET /api/measurements/options": { method: "GET"; response: Array<Pick<MeasurementData, "_id" | "id_num" | "name">> };
  "GET /api/measurements/options-by-tool/:id": { method: "GET"; params: { id: string }; response: Array<Pick<MeasurementData, "_id" | "name">> };
  "GET /api/measurements/manual-measurements/:id": { method: "GET"; params: { id: string }; response: Array<Pick<MeasurementData, "_id" | "name" | "lslKind" | "lsl" | "uslKind" | "usl" | "lclKind" | "lcl" | "uclKind" | "ucl" | "format" | "target" | "editHours" | "comment">> };
  "GET /api/measurements/:id": { method: "GET"; params: { id: string }; response: Pick<MeasurementData, "firstActionUnit" | "secondActionUnit"> };
  "POST /api/measurements/duplicate": { method: "POST"; body: { id: string[] }; response: MeasurementData[] };
  "POST /api/measurements/list-by-tools": { method: "POST"; body: { tools: string[] }; response: MeasurementData[] };
  "POST /api/measurements/manual-list-by-tools": { method: "POST"; body: { tools: string[] }; response: MeasurementData[] };
  "POST /api/measurements": { method: "POST"; body: Partial<MeasurementData>; response: MeasurementData };
  "PUT /api/measurements/:id": { method: "PUT"; params: { id: string }; body: Partial<MeasurementData>; response: MeasurementData };
  "DELETE /api/measurements/:id": { method: "DELETE"; params: { id: string }; response: void };
};
