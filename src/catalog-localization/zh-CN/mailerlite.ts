import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MailerLite",
  description: "邮件营销与订阅者分组管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ml_...",
      description:
        "MailerLite API 密钥，与 Authorization Bearer 请求头一起使用。在“集成 > MailerLite API”中生成：https://developers.mailerlite.com/docs/。",
    },
  },
};
