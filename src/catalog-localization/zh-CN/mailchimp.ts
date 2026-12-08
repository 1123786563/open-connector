import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailchimp",
  description: "邮件营销活动与订阅受众管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "0123456789abcdef-us1",
      description:
        "Mailchimp Marketing API 密钥，用于 HTTP Basic 认证。请在“个人资料 > 附加功能 > API 密钥”下生成：https://mailchimp.com/help/about-api-keys/",
    },
  },
};
