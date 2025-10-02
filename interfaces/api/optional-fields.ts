export type OptionalFieldData = {
  _id: string;
  table: string;
  name: string;
  type: string;
};

export type OptionalFieldsEndpointMap = {
  "GET /api/optional-fields": { method: "GET"; response: OptionalFieldData[] };
};
