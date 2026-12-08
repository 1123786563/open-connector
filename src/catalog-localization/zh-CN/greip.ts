import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Greip",
  description: "IP 情报、地理定位与欺诈检测",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "从 https://dashboard.greip.io/home 获取 API 密钥，请求通过 Authorization Bearer 传递。",
    },
  },
};
