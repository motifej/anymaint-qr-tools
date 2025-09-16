import type { MeasurementResultLogData } from "../models";

export type MeasurementResultLogEndpointMap = {
  "GET /api/measurement-result-logs": { method: "GET"; response: MeasurementResultLogData[] };
};
