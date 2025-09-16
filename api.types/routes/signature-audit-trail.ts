import type { SignatureAuditTrailData } from "../models";

export type SignatureAuditTrailEndpointMap = {
  "GET /api/signature-audit-trail": { method: "GET"; response: SignatureAuditTrailData[] };
};
