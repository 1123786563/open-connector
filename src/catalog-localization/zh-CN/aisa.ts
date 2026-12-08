import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AIsa",
  description: "网站与市场研究、社交发布和广告管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-aisa-...",
      description: "AIsa API 密钥，以 Bearer 令牌发送。请在 https://console.aisa.one 的 API Keys 页面创建并复制密钥。",
    },
  },
};
