import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mobile Text Alerts",
  description: "企业短信通知与订阅受众管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MTA_API_KEY",
      description:
        "作为 Bearer 令牌发送的 Mobile Text Alerts API 密钥。在“设置 > 开发者资源”下生成：https://platform.mobile-text-alerts.com#settings_developer",
    },
  },
};
