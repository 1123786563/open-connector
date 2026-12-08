import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Brave Search",
  description: "独立的网页、新闻、图片与视频搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BSAI...",
      description:
        "Brave Search API 密钥，在 X-Subscription-Token 请求头中发送。订阅计划后在 Brave Search API 仪表板中创建：https://api-dashboard.search.brave.com/app/keys。",
    },
  },
};
