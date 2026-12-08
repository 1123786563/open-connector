import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SendGrid",
  description: "事务邮件发送、发件人与模板管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SG....",
      description:
        "SendGrid API 密钥，用于 Authorization Bearer 请求头。在设置 > API 密钥中创建：https://www.twilio.com/docs/sendgrid/ui/account-and-settings/api-keys/。",
    },
  },
};
