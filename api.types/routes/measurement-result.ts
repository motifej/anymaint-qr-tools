import type { MeasurementResultData } from "../models";

export type MeasurementResultEndpointMap = {
  "GET /api/measurement-results": { method: "GET"; response: MeasurementResultData[] };
  "GET /api/measurement-results/manual/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
  "GET /api/measurement-results/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
  "GET /api/measurement-results/related-inventory/:id": { method: "GET"; params: { id: string }; response: Array<{ name: string; catalogNumber: string; batchNumber?: string; stockQuantity: number; unit?: string }> };
  "GET /api/measurement-results/results-by-event/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
  "POST /api/measurement-results/open-event": { method: "POST"; body: { measurement: string; comment?: string; attachments?: string[]; signature?: string; signaturePerson?: string }; response: MeasurementResultData };
  "POST /api/measurement-results": { method: "POST"; body: Partial<MeasurementResultData>; response: MeasurementResultData & { reMeasurementResult?: MeasurementResultData | null } };
  "POST /api/measurement-results/measure-again/:id": { method: "POST"; params: { id: string }; response: MeasurementResultData & { reMeasurementResult?: MeasurementResultData | null } };
  "POST /api/measurement-results/add-new-measurement/:id": { method: "POST"; params: { id: string }; response: MeasurementResultData };
  "PUT /api/measurement-results/table/:id": { method: "PUT"; params: { id: string }; body: { comment?: string }; response: MeasurementResultData };
  "PUT /api/measurement-results/:id": { method: "PUT"; params: { id: string }; body: Partial<MeasurementResultData>; response: MeasurementResultData & { reMeasurementResult?: MeasurementResultData | null } };
  "PUT /api/measurement-results/user-value/:id": { method: "PUT"; params: { id: string }; body: { userAddedValue: number; part: string }; response: MeasurementResultData };
  "DELETE /api/measurement-results/:id": { method: "DELETE"; params: { id: string }; response: void };
};
