import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tavily",
  description: "面向 AI 应用的网页搜索、提取与研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "tvly-...",
      description:
        "Tavily API 密钥，用于 Authorization: Bearer <apiKey> 请求头。在 Tavily 控制台的 API Keys 部分创建：https://docs.tavily.com/documentation/best-practices/api-key-management。",
    },
  },
};
