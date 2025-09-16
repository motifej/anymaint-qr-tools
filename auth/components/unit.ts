import type { UnitData } from "../models";

export type UnitEndpointMap = {
  "GET /api/units": { method: "GET"; response: UnitData[] };
  "GET /api/units/options": { method: "GET"; response: Pick<UnitData, "_id" | "name">[] };
  "POST /api/units": { method: "POST"; body: Partial<UnitData>; response: UnitData };
  "PUT /api/units/:id": { method: "PUT"; params: { id: string }; body: Partial<UnitData>; response: UnitData };
  "DELETE /api/units/:id": { method: "DELETE"; params: { id: string }; response: void };
};
