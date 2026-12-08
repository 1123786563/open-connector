import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cohere",
  description: "用于对话、向量生成与文档重排的语言模型",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "Cohere API 密钥，用于 Authorization Bearer 请求头。可在 https://dashboard.cohere.com/api-keys 创建或复制。",
    },
  },
};
