import { CompanyData } from "./company";
import { ToolData } from "./tools";

export type DrawingToolData = {
  _id: string;
  company: string | CompanyData;
  group?: string | ToolData;
  tool?: string | ToolData;
  top?: number;
  left?: number;
  height?: number;
  width?: number;
  color: string;
  textColor: string;
  borderColor: string;
  opacity: number;
  transparent?: boolean;
  isTextOnTransparent?: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type DrawingToolEndpointMap = {
  "GET /api/drawing-tools/:id?": { method: "GET"; params?: { id: string }; response: DrawingToolData[] };
};
