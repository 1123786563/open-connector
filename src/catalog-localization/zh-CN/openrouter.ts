import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenRouter",
  description: "AI 模型与推理服务商的统一访问",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "OpenRouter API 密钥，用于 Authorization Bearer 头。从 https://openrouter.ai/settings/keys 获取。",
    },
  },
};
