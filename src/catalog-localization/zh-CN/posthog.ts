import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PostHog",
  description: "基于事件追踪与分析报告的产品数据分析",
  auth: {
    api_key: {
      label: "个人 API 密钥",
      placeholder: "phx_...",
      description:
        "PostHog 个人 API 密钥，与 Authorization Bearer 请求头一起使用。在 https://us.posthog.com/settings/user-api-keys 或 https://eu.posthog.com/settings/user-api-keys 创建或管理。",
    },
  },
};
