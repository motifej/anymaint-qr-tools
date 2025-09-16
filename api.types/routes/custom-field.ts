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
};
