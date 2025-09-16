export type SubsystemsEndpointMap = {
  "GET /api/subsystems/:id": { method: "GET"; params: { id: string }; response: string[] };
  "POST /api/subsystems/create": { method: "POST"; body: { id_num: number; names: string[] }; response: { createdSubsustemsIds: string[] } | { error: string } };
};
