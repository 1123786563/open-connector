import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SMTP2GO",
  description: "邮件发送、投递活动追踪与账户分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "api-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      description:
        "SMTP2GO API 密钥随 X-Smtp2go-Api-Key 请求标头使用。在 SMTP2GO 应用的发送 > API 密钥下创建和管理密钥：https://app.smtp2go.com/。",
    },
  },
};
