import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Personal AI",
  description: "具有持久知识记忆的个性化 AI 角色",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PERSONAL_AI_API_KEY",
      description:
        "Personal AI API 密钥，通过 x-api-key 请求头发送。可在您的 Personal AI API 设置中创建或复制：https://docs.personal.ai/api-reference/endpoint/ai-message",
    },
  },
};
