import type { CustomFieldData } from "../models";

export interface CustomFieldListQuery {
  show?: string;
  company?: string;
  table?: string;
}

export interface UpdateFieldsBody {
  field?: { name: string; table: string; translationLabel?: string };
  label?: string;
  hide?: boolean;
  required?: boolean;
  type?: string;
  sectionName?: string;
  fieldName?: string;
  multipleSelection?: boolean;
  rules?: unknown;
  chartDataType?: string;
  dontPresentOnModal?: boolean;
  preventEditOnModal?: boolean;
  isRegularColumn?: boolean;
  displayOnBothModal?: boolean;
  sendWhatsAppTo?: string;
  translationKey?: string;
}

export type CustomFieldEndpointMap = {
  "GET /api/custom-fields": { method: "GET"; query?: CustomFieldListQuery; response: CustomFieldData[] };
  "POST /api/custom-fields": { method: "POST"; body: Partial<CustomFieldData>; response: CustomFieldData };
  "POST /api/custom-fields/update-fields": { method: "POST"; body: UpdateFieldsBody; response: void };
  "PUT /api/custom-fields/:table/:name": { method: "PUT"; params: { table: string; name: string }; body: Partial<CustomFieldData>; response: CustomFieldData };
  "DELETE /api/custom-fields/:table/:name": { method: "DELETE"; params: { table: string; name: string }; response: void };
};
