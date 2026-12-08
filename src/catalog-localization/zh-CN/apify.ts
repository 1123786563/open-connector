import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Apify",
  description: "基于可复用 Actor 的云端网页采集与自动化",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "apify_api_...",
      description:
        "Apify API 令牌，用于 Authorization Bearer 请求头。从 https://console.apify.com/settings/integrations 获取。",
    },
  },
};
