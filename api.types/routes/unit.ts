import type { UnitData } from "../models";

export type UnitEndpointMap = {
  "GET /api/units": { method: "GET"; response: UnitData[] };
  "GET /api/units/options": { method: "GET"; response: Pick<UnitData, "_id" | "name">[] };
};
