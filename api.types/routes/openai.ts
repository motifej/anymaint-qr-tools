import type { AIAssistantTextData } from "../models";

export type OpenaiEndpointMap = {
  "GET /api/openai/ai-assistant-text/:id": { method: "GET"; params: { id: string }; response: AIAssistantTextData | null };
  "POST /api/openai/fetch-all-tool-images/:toolId": { method: "POST"; params: { toolId: string }; response: Array<{ id?: string; url?: string } | string> };
  "POST /api/openai/ask": { method: "POST"; body: { search: string; tool?: string }; response: void };
  "POST /api/openai/simulator": { method: "POST"; body: { problemDescription: string; tool?: string; prefixOnePrompt?: string; prefixTwoPrompt?: string; suffixPrompt?: string }; response: void };
  "POST /api/openai/ai-maintenance-assistance": { method: "POST"; body: FormData; response: void };
  "POST /api/openai/ai-maintenance-assistance-for-file": { method: "POST"; body: FormData & { toolId?: string }; response: void };
  "POST /api/openai/ai-maintenance-parts-assistance-for-file": { method: "POST"; body: FormData; response: void };
  "POST /api/openai/ai-maintenance-assistance-from-file/:id": { method: "POST"; params: { id: string }; response: void };
};
