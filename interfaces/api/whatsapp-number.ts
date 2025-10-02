export type WhatsAppNumberData = {
  id_num: number;
  _id: string;
  customerId?: string;
  customerName?: string;
  whatsappNumber: string;
  seq?: number;
  isDeleted: boolean;
  testTo: boolean;
  testFrom: boolean;
  customFields: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
};

export type WhatsAppNumberEndpointMap = {
  "GET /api/whatsapp-numbers": { method: "GET"; response: WhatsAppNumberData[] };
};
