import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jina AI",
  description: "面向搜索的 AI 向量生成与相关性排序",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "JINA_API_KEY",
      description: "Jina AI API 密钥，作为 Bearer 令牌发送。可在 https://jina.ai/api-dashboard/key-manager 创建。",
    },
  },
};
