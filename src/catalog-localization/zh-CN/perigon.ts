import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Perigon",
  description: "新闻情报、事件聚类与来源分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PERIGON_API_KEY",
      description:
        "Perigon API 密钥，通过 x-api-key 请求头发送。在 https://www.perigon.io/dev 的开发者部分创建账户并管理 API 密钥。",
    },
  },
};
