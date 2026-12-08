import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Plausible Analytics",
  description: "注重隐私的网站流量与访客分析",
  auth: {
    api_key: {
      label: "统计 API 密钥",
      placeholder: "plausible_stats_api_key",
      description:
        "Plausible Stats API 密钥，与 Authorization Bearer 请求头一起使用。在“设置”->“API 密钥”中创建并选择 Stats API：https://plausible.io/docs/stats-api。",
    },
  },
};
