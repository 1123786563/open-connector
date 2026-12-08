import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kontent.ai",
  description: "面向多语言数字体验的结构化内容管理",
  auth: {
    api_key: {
      label: "管理 API 密钥",
      placeholder: "KONTENT_AI_MANAGEMENT_API_KEY",
      description:
        "Kontent.ai Management API 密钥，作为 Authorization: Bearer 令牌发送。从官方 Management API 密钥文档创建或复制密钥：https://kontent.ai/learn/docs/apis/management-api-v2/api-keys。",
    },
  },
};
