import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "You.com",
  description: "网页与新闻搜索及附引用研究回答",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOU_API_KEY",
      description:
        "You.com API 密钥，在 X-API-Key 标头中发送。在 You.com 平台 API 密钥页面创建或管理密钥：https://you.com/platform/api-keys",
    },
  },
};
