import type { MeasurementResultData } from "../models";

export type MeasurementResultEndpointMap = {
  "GET /api/measurement-results": { method: "GET"; response: MeasurementResultData[] };
  "GET /api/measurement-results/manual/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
  "GET /api/measurement-results/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
  "GET /api/measurement-results/related-inventory/:id": { method: "GET"; params: { id: string }; response: Array<{ name: string; catalogNumber: string; batchNumber?: string; stockQuantity: number; unit?: string }> };
  "GET /api/measurement-results/results-by-event/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
};
