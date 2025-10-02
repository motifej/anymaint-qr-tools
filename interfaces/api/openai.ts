import { CompanyData } from "./company";
import { UserData } from "./user";

export type AIAssistantTextData = {
  _id: string;
  company: string | CompanyData;
  user: string | UserData;
  text: string;
  createdAt: Date;
  updatedAt: Date;
};

export type OpenaiEndpointMap = {
  "GET /api/openai/ai-assistant-text/:id": { method: "GET"; params: { id: string }; response: AIAssistantTextData | null };
};
