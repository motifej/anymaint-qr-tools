import type { AIAssistantTextData } from "../models";

export type OpenaiEndpointMap = {
  "GET /api/openai/ai-assistant-text/:id": { method: "GET"; params: { id: string }; response: AIAssistantTextData | null };
};
