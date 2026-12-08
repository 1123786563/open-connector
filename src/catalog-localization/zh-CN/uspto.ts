import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "USPTO",
  description: "美国商标案件状态与官方文档查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_USPTO_API_KEY",
      description:
        "在 USPTO-API-KEY 头中发送的 USPTO API 密钥。在官方 API 密钥管理器中请求或查看你的密钥：https://account.uspto.gov/api-manager/。",
    },
  },
};
