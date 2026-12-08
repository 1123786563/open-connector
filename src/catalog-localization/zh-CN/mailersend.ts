import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MailerSend",
  description: "事务邮件投递、模板与发件人管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "mlsn_...",
      description:
        "MailerSend API 令牌，用于 Authorization Bearer 标头。请在“集成 > MailerSend API > 管理”中创建：https://www.mailersend.com/help/managing-api-tokens",
    },
  },
};
