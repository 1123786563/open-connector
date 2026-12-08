import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Umami",
  description: "网站流量、事件与实时访客分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "umami_api_key",
      description:
        "Umami Cloud API 密钥，用作 Authorization Bearer 令牌。在 Umami Cloud 账户设置中创建和管理 API 密钥：https://umami.is/docs/cloud/api-key。",
    },
  },
};
