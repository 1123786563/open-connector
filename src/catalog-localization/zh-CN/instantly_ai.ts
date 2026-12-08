import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Instantly.ai",
  description: "销售邮件外联活动与线索管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "INSTANTLY_API_KEY",
      description:
        "以 Bearer 令牌形式发送的 Instantly API 密钥。可在 Instantly 设置中创建或查看 API 密钥：https://app.instantly.ai/app/settings/integrations。",
    },
  },
};
