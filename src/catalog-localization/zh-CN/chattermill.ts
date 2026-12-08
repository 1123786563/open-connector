import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chattermill",
  description: "客户反馈主题分析与体验指标统计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "chattermill_api_key",
      description:
        "Chattermill API 密钥，作为 Bearer 令牌在 Authorization 请求头中发送。从 Chattermill API 设置页面创建或复制：https://app.chattermill.com/settings/api。",
    },
  },
};
