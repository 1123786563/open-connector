import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TabAPI",
  description: "域名情报、搜索结果与网页内容提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_live_...",
      description:
        "TabAPI API 密钥作为 Authorization Bearer 令牌发送。在 https://tabapi.com/settings/apikeys 创建或管理 API 密钥。",
    },
  },
};
