import type { MenuData } from "../models";

export type MenuEndpointMap = {
  "GET /api/menus": { method: "GET"; response: MenuData[] };
  "POST /api/menus": { method: "POST"; body: Partial<MenuData>; response: MenuData };
  "PUT /api/menus/:id": { method: "PUT"; params: { id: string }; body: Partial<MenuData>; response: MenuData };
  "DELETE /api/menus/:id": { method: "DELETE"; params: { id: string }; response: void };
};
