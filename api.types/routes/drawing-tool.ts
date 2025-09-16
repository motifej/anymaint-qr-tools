import type { DrawingToolData } from "../models";

export type DrawingToolEndpointMap = {
  "GET /api/drawing-tools/:id?": { method: "GET"; params?: { id: string }; response: DrawingToolData[] };
  "POST /api/drawing-tools/multiple": { method: "POST"; body: { drawingTools: Array<Partial<DrawingToolData>> }; response: DrawingToolData[] };
};
