import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Serpdog",
  description: "Google 搜索结果、新闻、视频与查询建议",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SERPDOG_API_KEY",
      description:
        "Serpdog API 密钥，作为 api_key 查询参数传递。官方账户 API 文档在 account_info 响应中显示：https://docs.serpdog.io/account-api。",
    },
  },
};
