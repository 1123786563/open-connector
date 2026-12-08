import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mistral AI",
  description: "语言模型与 AI 文档处理工具",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "Mistral API 密钥，用于 Authorization Bearer 头。从 https://console.mistral.ai/api-keys/ 获取。",
    },
  },
};
