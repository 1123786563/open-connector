import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Algolia",
  description: "面向网站和应用的托管搜索与索引服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ALGOLIA_API_KEY",
      description:
        "Algolia API 密钥，与 X-Algolia-API-Key 请求头一起使用。在 Algolia 仪表板中管理密钥：https://dashboard.algolia.com/account/api-keys。",
    },
  },
};
