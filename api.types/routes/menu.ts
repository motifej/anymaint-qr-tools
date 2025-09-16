import type { MenuData } from "../models";

export type MenuEndpointMap = {
  "GET /api/menus": { method: "GET"; response: MenuData[] };
};
