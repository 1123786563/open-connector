import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MailWizz",
  description: "邮件营销活动与订阅列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 MailWizz API 密钥",
      description:
        "MailWizz v2 API 密钥，通过 X-Api-Key 请求头发送。在 MailWizz 客户区的 API 密钥页面创建：https://www.mailwizz.com/kb/find-api-info/。",
    },
  },
};
