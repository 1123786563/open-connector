import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wachete",
  description: "网页监控与内容变化追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WACHETE_API_KEY",
      description:
        "Wachete API 密钥，用于创建短期 API 令牌。可从 Wachete 用户资料中复制，详见官方 API 指南：https://www.wachete.com/api",
    },
  },
};
