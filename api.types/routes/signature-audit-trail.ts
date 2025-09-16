import type { SignatureAuditTrailData } from "../models";

export type SignatureAuditTrailEndpointMap = {
  "GET /api/signature-audit-trail": { method: "GET"; response: SignatureAuditTrailData[] };
  "POST /api/signature-audit-trail": { method: "POST"; body: Partial<SignatureAuditTrailData>; response: SignatureAuditTrailData };
  "PUT /api/signature-audit-trail/:id": { method: "PUT"; params: { id: string }; body: Partial<SignatureAuditTrailData>; response: SignatureAuditTrailData };
  "DELETE /api/signature-audit-trail/:id": { method: "DELETE"; params: { id: string }; response: void };
};
