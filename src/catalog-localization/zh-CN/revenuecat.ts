import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RevenueCat",
  description: "应用订阅计费、客户权益与收入分析",
  auth: {
    api_key: {
      label: "V2 Secret API 密钥",
      placeholder: "sk_...",
      description:
        "RevenueCat REST API v2 Secret API 密钥，作为 Bearer 令牌发送。在 RevenueCat 项目设置的 API 密钥页面创建 V2 Secret Key：https://www.revenuecat.com/docs/welcome/authentication。",
    },
  },
};
